import { Route } from "@angular/router";

import { CLINICAL_ROUTES } from "./clinical.routes";

export const appRoutes: Route[] = [
  {
    path: "",
    children: CLINICAL_ROUTES,
  },
];
