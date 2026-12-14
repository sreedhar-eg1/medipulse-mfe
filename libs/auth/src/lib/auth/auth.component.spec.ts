import {
  ActivatedRouteSnapshot,
  provideRouter,
  Router,
  RouterStateSnapshot,
  UrlTree,
} from "@angular/router";
import {
  HttpClient,
  provideHttpClient,
  withInterceptors,
} from "@angular/common/http";
import {
  HttpTestingController,
  provideHttpClientTesting,
} from "@angular/common/http/testing";
import { TestBed } from "@angular/core/testing";

import { authTokenInterceptor } from "../interceptors/auth.interceptor";
import {
  clinicalRoleGuard,
  LegacyClinicalRoleGuard,
} from "../guards/role.guards";

import { AuthService } from "../services/auth.service";
import { inject } from "@angular/core";

describe("@medipulse/auth (Jest)", () => {
  let authService: AuthService;
  let httpClient: HttpClient;
  let httpMock: HttpTestingController;
  let router: Router;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        provideHttpClient(withInterceptors([authTokenInterceptor])),
        provideHttpClientTesting(),
      ],
    });

    authService = TestBed.inject(AuthService);
    httpClient = TestBed.inject(HttpClient);
    httpMock = TestBed.inject(HttpTestingController);
    router = TestBed.inject(Router);
  });

  afterEach(() => {
    httpMock.verify();
    jest.restoreAllMocks();
  });

  it("should attach Bearer token via authTokenInterceptor when session is active", () => {
    authService.setSession({
      token: "jwt-clinical-999",
      user: {
        id: "doc-1",
        name: "Dr. Kavita Rao",
        email: "kavita@medipulse.io",
        role: "DOCTOR",
        department: "Cardiology",
      },
    });

    httpClient.get("/api/patients").subscribe();

    const req = httpMock.expectOne("/api/patients");
    expect(req.request.headers.get("Authorization")).toBe(
      "Bearer jwt-clinical-999",
    );
    req.flush([]);
  });

  it("should omit Authorization header when user is unauthenticated", () => {
    authService.clearSession();

    httpClient.get("/api/public-doctors").subscribe();

    const req = httpMock.expectOne("/api/public-doctors");
    expect(req.request.headers.has("Authorization")).toBe(false);
    req.flush([]);
  });

  it("should allow authorized role in functional clinicalRoleGuard and redirect unauthorized role", () => {
    authService.setSession({
      token: "jwt-nurse-111",
      user: {
        id: "nur-1",
        name: "Sneha Nair",
        email: "sneha@medipulse.io",
        role: "NURSE",
        department: "Outpatient",
      },
    });

    const mockRoute = {} as ActivatedRouteSnapshot;
    const mockState = {} as RouterStateSnapshot;

    const nurseAlloed = TestBed.runInInjectionContext(() => {
      return clinicalRoleGuard(["DOCTOR", "NURSE"])(mockRoute, mockState);
    });
    expect(nurseAlloed).toBe(true);

    const billingDenied = TestBed.runInInjectionContext(() => {
      return clinicalRoleGuard(["BILLING_OFFICER"])(mockRoute, mockState);
    });
    expect(billingDenied).toBeInstanceOf(UrlTree);
  });

  it("should enforce role restrictions in classic LegacyClinicalRoleGuard", () => {
    const legacyGuard = TestBed.inject(LegacyClinicalRoleGuard);
    const redirectSpy = jest.spyOn(router, "createUrlTree");

    authService.setSession({
      token: "jwt-bill-222",
      user: {
        id: "bill-1",
        name: "Rohan Desai",
        email: "rohan@medipulse.io",
        role: "BILLING_OFFICER",
        department: "Revenue Cycle",
      },
    });

    const allowedSnapshot = {
      data: { roles: ["BILLING_OFFICER", "ADMIN"] },
    } as unknown as ActivatedRouteSnapshot;

    const deniedSnapshot = {
      data: { roles: ["DOCTOR"] },
    } as unknown as ActivatedRouteSnapshot;

    expect(legacyGuard.canActivate(allowedSnapshot)).toBe(true);
    expect(legacyGuard.canActivate(deniedSnapshot)).toBeInstanceOf(UrlTree);
    expect(redirectSpy).toHaveBeenCalledWith(["/"]);
  });
});
