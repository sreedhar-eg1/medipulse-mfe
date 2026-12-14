export type ClinicalRole = "ADMIN" | "DOCTOR" | "NURSE" | "BILLING_OFFICER";

export interface ClinicalUser {
  readonly id: string;
  readonly name: string;
  readonly email: string;
  readonly role: ClinicalRole;
  readonly department: string;
}

export interface AuthSession {
  readonly token: string;
  readonly user: ClinicalUser;
}
