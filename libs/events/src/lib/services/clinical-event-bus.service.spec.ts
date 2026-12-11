import { TestBed } from "@angular/core/testing";
import { ClinicalEventBusService } from "./clinical-event-bus.service";
import { firstValueFrom } from "rxjs";
import {
  AppointmentBookedPayload,
  MediPulseEvent,
} from "../models/clinical-events.model";

describe("ClinicalEventBusService (Vitest)", () => {
  let service: ClinicalEventBusService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ClinicalEventBusService);
  });

  it("should update activePatient and hasActivePatient signals when PATIENT_SELECTED is dispatched", () => {
    expect(service.hasActivePatient()).toBe(false);
    expect(service.activePatient()).toBeNull();

    service.dispatch(
      "PATIENT_SELECTED",
      { patientId: "pat-01", fullName: "Aarav Sharma", mrn: "MRN-8841" },
      "appointments",
    );

    expect(service.hasActivePatient()).toBe(true);
    expect(service.activePatient()).toEqual({
      patientId: "pat-01",
      fullName: "Aarav Sharma",
      mrn: "MRN-8841",
    });
  });

  it("should filter and emit strongly-typed RxJS events for subscribers", async () => {
    const nextBookingPromise: Promise<MediPulseEvent<"APPOINTMENT_BOOKED">> =
      firstValueFrom(service.on("APPOINTMENT_BOOKED"));

    const payload: AppointmentBookedPayload = {
      appointmentId: "apt-500",
      patientId: "pat-01",
      doctorName: "Dr. Kavita Rao",
      consultationFee: 1200,
    };

    // Dispatch an unrelated event first to prove filter() ignores it
    service.dispatch(
      "PRESCRIPTION_ISSUED",
      { prescriptionId: "rx-1", patientId: "pat-01", medicationCount: 2 },
      "clinical",
    );

    service.dispatch("APPOINTMENT_BOOKED", payload, "appointments");

    const received = await nextBookingPromise;

    expect(received.type).toBe("APPOINTMENT_BOOKED");
    expect(received.sourceMfe).toBe("appointments");
    expect(received.payload).toEqual(payload);
  });

  it("should cap eventHistory at 20 most recent events", () => {
    for (let i = 0; i <= 25; i++) {
      service.dispatch(
        "PRESCRIPTION_ISSUED",
        { prescriptionId: `rx-${i}`, patientId: "pat-01", medicationCount: 1 },
        "clinical",
      );
    }

    expect(service.recentEvents()).toHaveLength(20);
    expect(service.recentEvents()[0].payload).toEqual({
      prescriptionId: "rx-25",
      patientId: "pat-01",
      medicationCount: 1,
    });
  });
});
