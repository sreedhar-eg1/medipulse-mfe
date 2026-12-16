import { Type } from "@angular/core";
import { Route, Routes } from "@angular/router";

import { loadRemoteModule } from "@angular-architects/native-federation";

import { ShellHomeComponent } from "./components/shell-home/shell-home.component";
import { RemoteUnavailableComponent } from "./components/remote-unavailable/remote-unavailable.component";

function loadSafeRemoteRoutes(
  remoteName: string,
  exposedModule: string,
  exportKey: string,
): () => Promise<Routes | Type<unknown>> {
  return () =>
    loadRemoteModule({ remoteName, exposedModule })
      .then((m: Record<string, Routes | Type<unknown> | undefined>) => {
        const entry = m[exportKey];
        if (!entry) {
          throw new Error(
            `Remote "${remoteName}" exposed module "${exposedModule}" does not export "${exportKey}".`,
          );
        }
        return entry;
      })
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
    loadChildren: loadSafeRemoteRoutes("billing", "./Module", "BillingModule"),
  },
  {
    path: "**",
    redirectTo: "",
  },
];
