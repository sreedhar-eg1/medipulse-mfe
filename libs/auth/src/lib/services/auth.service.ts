import { computed, Injectable, signal } from "@angular/core";
import { AuthSession, ClinicalRole, ClinicalUser } from "../models/auth.model";

@Injectable({
  providedIn: "root",
})
export class AuthService {
  private readonly sessionState = signal<AuthSession | null>(null);

  public readonly currentUser = computed<ClinicalUser | null>(
    () => this.sessionState()?.user ?? null,
  );
  public readonly token = computed<string | null>(
    () => this.sessionState()?.token ?? null,
  );
  public readonly isAuthenticated = computed<boolean>(
    () => this.sessionState() !== null,
  );

  public setSession(session: AuthSession): void {
    this.sessionState.set(session);
  }

  public clearSession(): void {
    this.sessionState.set(null);
  }

  public hasAnyRole(allowedRole: readonly ClinicalRole[]): boolean {
    const user = this.currentUser();
    if (!user) return false;

    return allowedRole.includes(user.role);
  }
}
