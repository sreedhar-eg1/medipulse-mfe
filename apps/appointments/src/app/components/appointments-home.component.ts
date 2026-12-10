import {
  ChangeDetectionStrategy,
  Component,
  computed,
  signal,
} from "@angular/core";

interface DoctorSlot {
  readonly id: string;
  readonly doctorName: string;
  readonly specialty: string;
  readonly time: string;
  readonly booked: boolean;
}

@Component({
  selector: "mp-appointments-home",
  imports: [],
  templateUrl: "./appointments-home.component.html",
  styleUrl: "./appointments-home.component.scss",
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppointmentsHomeComponent {
  protected readonly slots = signal<readonly DoctorSlot[]>([
    {
      id: "slot-101",
      doctorName: "Dr. Kavita Rao",
      specialty: "Cardiology",
      time: "09:30 AM - 10:00 AM",
      booked: false,
    },
    {
      id: "slot-102",
      doctorName: "Dr. Arjun Mehta",
      specialty: "Internal Medicine",
      time: "10:15 AM - 10:45 AM",
      booked: false,
    },
    {
      id: "slot-103",
      doctorName: "Dr. Priya Nair",
      specialty: "Neurology",
      time: "11:00 AM - 11:30 AM",
      booked: true,
    },
  ]);

  protected readonly availableCount = computed<number>(
    () => this.slots().filter((slot) => !slot.booked).length,
  );

  protected bookSlot(slotId: string): void {
    this.slots.update((current) =>
      current.map((slot) =>
        slot.id === slotId ? { ...slot, booked: true } : slot,
      ),
    );
  }
}
