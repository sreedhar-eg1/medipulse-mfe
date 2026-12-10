import { Component, signal } from "@angular/core";
import { RouterModule } from "@angular/router";

interface NavItem {
  label: string;
  path: string;
  port: number;
}

@Component({
  imports: [RouterModule],
  selector: "mp-root",
  templateUrl: "./app.html",
  styleUrl: "./app.scss",
})
export class App {
  protected readonly navItems = signal<NavItem[]>([
    { label: "Command Center", path: "/", port: 4200 },
    { label: "Appointments", path: "/appointments", port: 4201 },
  ]);
}
