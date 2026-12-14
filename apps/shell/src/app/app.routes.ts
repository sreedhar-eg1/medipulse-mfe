import { Route, Routes } from "@angular/router";

import { loadRemoteModule } from "@angular-architects/native-federation";

import { ShellHomeComponent } from "./components/shell-home/shell-home.component";
import { RemoteUnavailableComponent } from "./components/remote-unavailable/remote-unavailable.component";

function loadSafeRemoteRoutes(
  remoteName: string,
  exposedModule: string,
  exportKey: string,
): () => Promise<Routes> {
  return () =>
    loadRemoteModule({ remoteName, exposedModule })
      .then((m: Record<string, Routes>) => m[exportKey])
      .catch((err: unknown) => {
        console.error(
          `[MediPulse Shell] Remote "${remoteName}" unavailable:`,
          err,
        );
        return [{ path: "", component: RemoteUnavailableComponent }];
      });
}

export const appRoutes: Route[] = [
  {
    path: "",
    pathMatch: "full",
    component: ShellHomeComponent,
  },
  {
    path: "appointments",
    loadChildren: loadSafeRemoteRoutes(
      "appointments",
      "./Routes",
      "APPOINTMENTS_ROUTES",
    ),
  },
  {
    path: "clinical",
    loadChildren: loadSafeRemoteRoutes(
      "clinical",
      "./Routes",
      "CLINICAL_ROUTES",
    ),
  },
  {
    path: "billing",
    loadChildren: loadSafeRemoteRoutes("billing", "./Module", "BILLING_ROUTES"),
  },
  {
    path: "**",
    redirectTo: "",
  },
];
