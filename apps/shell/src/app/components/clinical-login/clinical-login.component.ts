import { HttpClient, HttpErrorResponse } from "@angular/common/http";
import {
  ChangeDetectionStrategy,
  Component,
  inject,
  signal,
} from "@angular/core";
import { FormsModule } from "@angular/forms";

import { AuthService, AuthSession } from "@medipulse/auth";

@Component({
  selector: "mp-clinical-login",
  imports: [FormsModule],
  templateUrl: "./clinical-login.component.html",
  styleUrl: "./clinical-login.component.scss",
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ClinicalLoginComponent {
  private readonly http = inject(HttpClient);
  private readonly authService = inject(AuthService);

  protected readonly selectedEmail = signal<string>("doctor@medipulse.io");
  protected readonly password = signal<string>("Password@123");
  protected readonly isSubmitting = signal<boolean>(false);
  protected readonly errorMessage = signal<string | null>(null);

  protected selectPreset(email: string): void {
    this.selectedEmail.set(email);
    this.errorMessage.set(null);
  }

  protected submitLogin(): void {
    this.isSubmitting.set(true);
    this.errorMessage.set(null);

    this.http
      .post<AuthSession>("/api/auth/login", {
        email: this.selectedEmail(),
        password: this.password(),
      })
      .subscribe({
        next: (session) => {
          this.authService.setSession(session);
          this.isSubmitting.set(false);
        },
        error: (err: HttpErrorResponse) => {
          const message =
            (err.error as { message?: string } | null)?.message ??
            "Unable to verify clinical credentials";

          this.errorMessage.set(message);
          this.isSubmitting.set(false);
        },
      });
  }
}
