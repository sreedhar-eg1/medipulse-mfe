import { ClinicalUserRecord, ClinicalVitalsEntity, BillingInvoiceEntity, DoctorSlotEntity } from "../models/domain.model";

export class ClinicalDataStore {
    public readonly users: readonly ClinicalUserRecord[] = [
    {
      id: 'usr-doc-01',
      name: 'Dr. Kavita Rao',
      email: 'doctor@medipulse.io',
      password: 'Password@123',
      role: 'DOCTOR',
      department: 'Cardiology',
    },
    {
      id: 'usr-nur-01',
      name: 'Sneha Nair',
      email: 'nurse@medipulse.io',
      password: 'Password@123',
      role: 'NURSE',
      department: 'Outpatient Triage',
    },
    {
      id: 'usr-bil-01',
      name: 'Rohan Desai',
      email: 'billing@medipulse.io',
      password: 'Password@123',
      role: 'BILLING_OFFICER',
      department: 'Revenue Cycle',
    },
    {
      id: 'usr-adm-01',
      name: 'Ananya Kulkarni',
      email: 'admin@medipulse.io',
      password: 'Password@123',
      role: 'ADMIN',
      department: 'Clinical Operations',
    },
  ];

  public slots: DoctorSlotEntity[] = [
    {
      id: 'slot-101',
      doctorName: 'Dr. Kavita Rao',
      specialty: 'Cardiology',
      time: '09:30 AM - 10:00 AM',
      consultationFee: 1200,
      booked: false,
    },
    {
      id: 'slot-102',
      doctorName: 'Dr. Arjun Mehta',
      specialty: 'Internal Medicine',
      time: '10:15 AM - 10:45 AM',
      consultationFee: 900,
      booked: false,
    },
    {
      id: 'slot-103',
      doctorName: 'Dr. Priya Nair',
      specialty: 'Neurology',
      time: '11:00 AM - 11:30 AM',
      consultationFee: 1500,
      booked: true,
      patientName: 'Aarav Sharma',
      patientMrn: 'MRN-8841',
    },
  ];

  public vitals: ClinicalVitalsEntity[] = [
    {
      patientId: 'pat-01',
      patientName: 'Aarav Sharma',
      mrn: 'MRN-8841',
      heartRateBpm: 74,
      bloodPressure: '118/76 mmHg',
      spo2Percent: 99,
      temperatureCelsius: 36.8,
      recordedBy: 'Sneha Nair, RN',
      updatedAt: new Date().toISOString(),
    },
  ];

  public invoices: BillingInvoiceEntity[] = [
    {
      invoiceId: 'INV-2026-001',
      patientId: 'pat-01',
      patientName: 'Aarav Sharma',
      amountInr: 1500,
      status: 'INSURANCE_APPROVED',
      serviceDescription: 'Neurology Outpatient Consultation',
    },
  ];
}