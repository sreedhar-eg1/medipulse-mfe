import { CanActivateFn, Router, UrlTree } from "@angular/router";
import { inject } from "@angular/core";

import { AuthService } from "../services/auth.service";

import { ClinicalRole } from "../models/auth.model";

/**
 * Modern Functional Guard Factory for Standalone Routes
 */
export function clinicalRoleGuard(allowedRoles: ClinicalRole[]): CanActivateFn {
  return (): UrlTree | boolean => {
    const authService = inject(AuthService);
    const router = inject(Router);

    if (!authService.isAuthenticated()) {
      return router.createUrlTree(["/"]);
    }

    return authService.hasAnyRole(allowedRoles)
      ? true
      : router.createUrlTree(["/"]);
  };
}



