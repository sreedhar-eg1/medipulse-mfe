import { computed, Injectable, signal } from "@angular/core";

import { filter, map, Observable, Subject } from "rxjs";

import {
  MediPulseEvent,
  MediPulseEventMap,
  MediPulseEventType,
  PatientSelectedPayload,
} from "../models/clinical-events.model";

@Injectable({
  providedIn: "root",
})
export class ClinicalEventBusService {
  private readonly eventStream$ = new Subject<MediPulseEvent>();

  // Shared reactive signal state accessible across all remotes
  private readonly activePatientState = signal<PatientSelectedPayload | null>(
    null,
  );
  private readonly eventHistoryState = signal<MediPulseEvent[]>([]);

  public readonly activePatient = this.activePatientState.asReadonly();
  public readonly hasActivePatient = computed(
    () => this.activePatient() !== null,
  );
  public readonly recentEvents = this.eventHistoryState.asReadonly();

  public dispatch<K extends MediPulseEventType>(
    type: K,
    payload: MediPulseEventMap[K],
    sourceMfe: MediPulseEvent["sourceMfe"],
  ): void {
    const event: MediPulseEvent<K> = {
      type,
      payload,
      timestamp: Date.now(),
      sourceMfe,
    };

    if (type === "PATIENT_SELECTED") {
      this.activePatientState.set(payload as PatientSelectedPayload);
    }

    this.eventHistoryState.update((history) =>
      [event, ...history].slice(0, 20),
    );
    this.eventStream$.next(event);
  }

  public on<K extends MediPulseEventType>(
    eventType: K,
  ): Observable<MediPulseEvent<K>> {
    return this.eventStream$.asObservable().pipe(
      filter((event): event is MediPulseEvent<K> => event.type === eventType),
      map((event) => event),
    );
  }

  public clearActivePatient(): void {
    this.activePatientState.set(null);
  }
}
