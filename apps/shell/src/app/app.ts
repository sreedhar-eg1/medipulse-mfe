import {
  ChangeDetectionStrategy,
  Component,
  inject,
  signal,
} from "@angular/core";
import { Router, RouterModule } from "@angular/router";

import { AuthService } from "@medipulse/auth";

interface NavItem {
  label: string;
  path: string;
}

@Component({
  imports: [RouterModule],
  selector: "mp-shell-root",
  templateUrl: "./app.html",
  styleUrl: "./app.scss",
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  protected readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  protected readonly navItems = signal<readonly NavItem[]>([
    { label: "Command Center", path: "/" },
    { label: "Appointments", path: "/appointments" },
    { label: "Clinical EHR", path: "/clinical" },
    { label: "Billing & Claims", path: "/billing" },
  ]);

  protected signOut(): void {
    this.authService.clearSession();
    this.router.navigate(["/"]);
  }
}
