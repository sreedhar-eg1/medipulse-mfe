export interface PatientSelectedPayload {
  readonly patientId: string;
  readonly fullName: string;
  readonly mrn: string; // Medical Record Number
}

export interface AppointmentBookedPayload {
  readonly appointmentId: string;
  readonly patientId: string;
  readonly doctorName: string;
  readonly consultationFee: number;
}

export interface PrescriptionIssuedPayload {
  readonly prescriptionId: string;
  readonly patientId: string;
  readonly medicationCount: number;
}

export type MediPulseEventMap = {
  PATIENT_SELECTED: PatientSelectedPayload;
  APPOINTMENT_BOOKED: AppointmentBookedPayload;
  PRESCRIPTION_ISSUED: PrescriptionIssuedPayload;
};

export type MediPulseEventType = keyof MediPulseEventMap;

export interface MediPulseEvent<
  K extends MediPulseEventType = MediPulseEventType,
> {
  readonly type: K;
  readonly payload: MediPulseEventMap[K];
  readonly timestamp: number;
  readonly sourceMfe: "shell" | "appointments" | "clinical" | "billing";
}
