import { Component, inject } from "@angular/core";

import { ClinicalBadgeComponent } from "@medipulse/ui";
import { ClinicalEventBusService } from "@medipulse/events";

@Component({
  selector: "app-clinical-home",
  imports: [ClinicalBadgeComponent],
  templateUrl: "./clinical-home.component.html",
  styleUrl: "./clinical-home.component.scss",
})
export class ClinicalHomeComponent {
  protected readonly eventBus = inject(ClinicalEventBusService);
}
