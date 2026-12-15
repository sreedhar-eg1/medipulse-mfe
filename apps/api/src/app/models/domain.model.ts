export type ClinicalRole = "ADMIN" | "DOCTOR" | "NURSE" | "BILLING_OFFICER";

export interface ClinicalUserRecord {
  readonly id: string;
  readonly name: string;
  readonly email: string;
  readonly password: string;
  readonly role: ClinicalRole;
  readonly department: string;
}

export interface JwtUserPayload {
  readonly sub: string;
  readonly name: string;
  readonly email: string;
  readonly role: ClinicalRole;
  readonly department: string;
}

export interface ClinicalVitalsEntity {
  readonly patientId: string;
  readonly patientName: string;
  readonly mrn: string;
  readonly heartRateBpm: number;
  readonly bloodPressure: string;
  readonly spo2Percent: number;
  readonly temperatureCelsius: number;
  readonly recordedBy: string;
  readonly updatedAt: string;
}

export interface DoctorSlotEntity {
  readonly id: string;
  readonly doctorName: string;
  readonly specialty: string;
  readonly time: string;
  readonly consultationFee: number;
  readonly booked: boolean;
  readonly patientName?: string;
  readonly patientMrn?: string;
}

export interface BillingInvoiceEntity {
  readonly invoiceId: string;
  readonly patientId: string;
  readonly patientName: string;
  readonly amountInr: number;
  readonly status: "PENDING" | "INSURANCE_APPROVED" | "SETTLED";
  readonly serviceDescription: string;
}
