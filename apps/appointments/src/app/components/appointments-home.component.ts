import {
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  inject,
  signal,
} from "@angular/core";
import { Router } from "@angular/router";
import {
  takeUntilDestroyed,
  toObservable,
  toSignal,
} from "@angular/core/rxjs-interop";

import { ClinicalBadgeComponent } from "@medipulse/ui";
import { ClinicalEventBusService } from "@medipulse/events";

import { AppointmentsApiService } from "../services/appointments-api.service";

import { DoctorSlot } from "../models/appointment.model";
import {
  catchError,
  combineLatest,
  debounceTime,
  distinctUntilChanged,
  exhaustMap,
  of,
  startWith,
  Subject,
  switchMap,
  tap,
} from "rxjs";
import { HttpErrorResponse } from "@angular/common/http";

@Component({
  selector: "mp-appointments-home",
  imports: [ClinicalBadgeComponent],
  templateUrl: "./appointments-home.component.html",
  styleUrl: "./appointments-home.component.scss",
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppointmentsHomeComponent {
  private readonly api = inject(AppointmentsApiService);
  private readonly eventBus = inject(ClinicalEventBusService);
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);

  protected readonly specialties: readonly string[] = [
    "All",
    "Cardiology",
    "Internal Medicine",
    "Neurology",
  ];

  // Filter & Intake Signals
  protected readonly searchQuery = signal<string>("");
  protected readonly selectedSpecialty = signal<string>("All");
  protected readonly patientName = signal<string>("Meera Krishnan");
  protected readonly patientMrn = signal<string>("MRN-4012");

  // UI Feedback Signals
  protected readonly bookingSlotId = signal<string | null>(null);
  protected readonly errorMessage = signal<string | null>(null);
  protected readonly confirmationMessage = signal<string | null>(null);

  // Trigger subjects for reactive RxJS pipelines
  private readonly refreshTrigger$ = new Subject<void>();
  private readonly bookCommand$ = new Subject<DoctorSlot>();

  // Reactive RxJS Typeahead + Filter Stream bridged to a Signal
  private readonly slotsStream$ = combineLatest([
    toObservable(this.searchQuery).pipe(
      debounceTime(250),
      distinctUntilChanged(),
    ),
    toObservable(this.selectedSpecialty).pipe(distinctUntilChanged()),
    this.refreshTrigger$.pipe(startWith(undefined)),
  ]).pipe(
    switchMap(([query, specialty]) =>
      this.api.searchSlots(query, specialty).pipe(
        catchError((err: HttpErrorResponse) => {
          const msg =
            (err.error as { message?: string } | null)?.message ??
            "Sign in via Command Center to view consultation slots.";

          this.errorMessage.set(msg);
          return of([] as readonly DoctorSlot[]);
        }),
      ),
    ),
  );

  protected readonly slots = toSignal(this.slotsStream$, {
    initialValue: [] as DoctorSlot[],
  });

  protected readonly availableCount = computed<number>(
    () => this.slots().filter((s) => !s.booked).length,
  );

  protected readonly bookedSlots = computed<readonly DoctorSlot[]>(() =>
    this.slots().filter((s) => s.booked),
  );

  constructor() {
    this.bookCommand$
      .pipe(
        tap((slot) => {
          this.bookingSlotId.set(slot.id);
          this.errorMessage.set(null);
          this.confirmationMessage.set(null);
        }),
        exhaustMap((slot) =>
          this.api
            .bookSlot(slot.id, {
              patientMrn: this.patientMrn() || "MRN-0000",
              patientName: this.patientName() || "Walk-In Patient",
            })
            .pipe(
              tap((updatedSlot) => {
                this.bookingSlotId.set(null);
                this.confirmationMessage.set(
                  `Reserved ${updatedSlot.doctorName} (${updatedSlot.time}) for ${updatedSlot.patientName}.`,
                );

                // Broadcast cross-MFE events on the shared singleton bus
                this.eventBus.dispatch(
                  "APPOINTMENT_BOOKED",
                  {
                    appointmentId: updatedSlot.id,
                    patientId: updatedSlot.patientMrn ?? "pat-walkin",
                    doctorName: updatedSlot.doctorName,
                    consultationFee: updatedSlot.consultationFee,
                  },
                  "appointments",
                );

                this.eventBus.dispatch(
                  "PATIENT_SELECTED",
                  {
                    fullName: updatedSlot.patientName ?? "Walk-In Patient",
                    mrn: updatedSlot.patientMrn ?? "MRN-0000",
                    patientId: updatedSlot.id,
                  },
                  "appointments",
                );

                this.refreshTrigger$.next();
              }),
              catchError((err: HttpErrorResponse) => {
                const msg =
                  (err.error as { message?: string } | null)?.message ??
                  "Unable to complete slot reservation.";

                this.errorMessage.set(msg);

                return of(null);
              }),
            ),
        ),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe();
  }

  protected onSearchInput(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.searchQuery.set(value);
  }

  protected onPatientNameInput(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.patientName.set(value);
  }

  protected onPatientMrnInput(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.patientMrn.set(value);
  }

  protected requestBooking(slot: DoctorSlot): void {
    this.bookCommand$.next(slot);
  }

  protected openPatientChart(slot: DoctorSlot): void {
    this.eventBus.dispatch(
      "PATIENT_SELECTED",
      {
        patientId: slot.id,
        fullName: slot.patientName ?? "Aarav Sharma",
        mrn: slot.patientMrn ?? "MRN-8841",
      },
      "appointments",
    );

    void this.router.navigateByUrl("/clinical");
  }
}
