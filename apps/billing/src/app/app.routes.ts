import { Route } from "@angular/router";

export const appRoutes: Route[] = [
  {
    path: "",
    loadChildren: () => import("./billing-module").then((m) => m.BillingModule),
  },
];
