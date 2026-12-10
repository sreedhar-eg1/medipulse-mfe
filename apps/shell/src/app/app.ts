import { ChangeDetectionStrategy, Component, signal } from "@angular/core";
import { RouterModule } from "@angular/router";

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
  protected readonly navItems = signal<readonly NavItem[]>([
    { label: "Command Center", path: "/" },
    { label: "Appointments", path: "/appointments" },
  ]);
}
