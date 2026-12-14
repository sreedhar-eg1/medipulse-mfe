import {
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
} from "@angular/core";

export type BadgeTone = "neutral" | "success" | "warning" | "critical";

@Component({
  selector: "mp-clinical-badge",
  imports: [],
  templateUrl: "./clinical-badge.component.html",
  styleUrl: "./clinical-badge.component.scss",
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ClinicalBadgeComponent {
  public readonly label = input.required<string>();
  public readonly tone = input<BadgeTone>("neutral");

  protected readonly badgeClasses = computed(
    () => `mp-badge mp-badge--${this.tone()}`,
  );
}
