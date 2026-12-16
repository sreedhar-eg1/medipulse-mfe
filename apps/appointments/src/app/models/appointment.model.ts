export interface DoctorSlot {
  readonly id: string;
  readonly doctorName: string;
  readonly specialty: string;
  readonly time: string;
  readonly consultationFee: number;
  readonly booked: boolean;
  readonly patientName?: string;
  readonly patientMrn?: string;
}

export interface BookSlotRequest {
  readonly patientName: string;
  readonly patientMrn: string;
}
