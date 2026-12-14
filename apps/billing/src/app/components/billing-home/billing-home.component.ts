import { ChangeDetectionStrategy, Component, inject } from "@angular/core";

import { ClinicalEventBusService } from "@medipulse/events";

@Component({
  selector: "app-billing-home",
  // eslint-disable-next-line @angular-eslint/prefer-standalone
  standalone: false,
  templateUrl: "./billing-home.component.html",
  styleUrl: "./billing-home.component.scss",
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BillingHomeComponent {
  protected readonly eventBus = inject(ClinicalEventBusService);
}
