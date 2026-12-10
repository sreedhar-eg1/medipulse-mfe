import { Route } from "@angular/router";

import { APPOINTMENTS_ROUTES } from "./appointments.routes";

export const appRoutes: Route[] = [
  {
    path: "",
    children: APPOINTMENTS_ROUTES,
  },
];
