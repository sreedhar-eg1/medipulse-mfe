import { Route } from "@angular/router";

import { ClinicalHomeComponent } from "./components/clinical-home/clinical-home.component";

export const CLINICAL_ROUTES: Route[] = [
  {
    path: "",
    component: ClinicalHomeComponent,
  },
];
