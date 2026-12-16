import { ChangeDetectionStrategy, Component, inject } from "@angular/core";
import { RouterLink } from "@angular/router";

import { AuthService } from "@medipulse/auth";
import { ClinicalBadgeComponent } from "@medipulse/ui";

import { ClinicalLoginComponent } from "../clinical-login/clinical-login.component";

@Component({
  selector: "mp-shell-home",
  imports: [ClinicalLoginComponent, ClinicalBadgeComponent, RouterLink],
  templateUrl: "./shell-home.component.html",
  styleUrl: "./shell-home.component.scss",
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ShellHomeComponent {
  protected authService = inject(AuthService);
}
