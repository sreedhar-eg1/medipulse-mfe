import {
  ActivatedRouteSnapshot,
  CanActivate,
  CanActivateFn,
  GuardResult,
  MaybeAsync,
  Router,
  UrlTree,
} from "@angular/router";
import { inject, Injectable } from "@angular/core";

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

/**
 * Classic Class-Based Guard for Legacy NgModule Routes (e.g., billing remote)
 */
@Injectable({
  providedIn: "root",
})
export class LegacyClinicalRoleGuard implements CanActivate {
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  canActivate(route: ActivatedRouteSnapshot): MaybeAsync<GuardResult> {
    const allowedRoles =
      (route.data["roles"] as readonly ClinicalRole[] | undefined) ?? [];

    if (!this.authService.isAuthenticated()) {
      return this.router.createUrlTree(["/"]);
    }

    if (
      allowedRoles.length === 0 ||
      this.authService.hasAnyRole(allowedRoles)
    ) {
      return true;
    }

    return this.router.createUrlTree(["/"]);
  }
}
