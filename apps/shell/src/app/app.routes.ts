import { Route, Routes } from "@angular/router";

import { loadRemoteModule } from "@angular-architects/native-federation";

import { ShellHomeComponent } from "./components/shell-home/shell-home.component";

export const appRoutes: Route[] = [
  {
    path: "",
    pathMatch: "full",
    component: ShellHomeComponent,
  },
  {
    path: "appointments",
    loadChildren: () =>
      loadRemoteModule({
        remoteName: "appointments",
        exposedModule: "./Routes",
      }).then((m: { APPOINTMENTS_ROUTES: Routes }) => m.APPOINTMENTS_ROUTES),
  },
  {
    path: "**",
    redirectTo: "",
  },
];
