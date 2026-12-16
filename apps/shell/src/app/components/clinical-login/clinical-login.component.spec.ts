import { ComponentFixture, TestBed } from "@angular/core/testing";
import {
  HttpTestingController,
  provideHttpClientTesting,
} from "@angular/common/http/testing";
import { describe, beforeEach, it } from "vitest";

import { AuthService, AuthSession } from "@medipulse/auth";

import { ClinicalLoginComponent } from "./clinical-login.component";
import { provideHttpClient } from "@angular/common/http";

describe("ClinicalLoginComponent (Vitest)", () => {
  let fixture: ComponentFixture<ClinicalLoginComponent>;
  let httpMock: HttpTestingController;
  let authService: AuthService;
  let compiled: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ClinicalLoginComponent],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    authService = TestBed.inject(AuthService);
    httpMock = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(ClinicalLoginComponent);
    await fixture.whenStable();
    compiled = fixture.nativeElement as HTMLElement;
  });

  it("should POST credentials to /api/auth/login and store session in AuthService singleton", async () => {
    const submitBtn = compiled.querySelector(
      ".submit-btn",
    ) as HTMLButtonElement;
    submitBtn.click();

    const req = httpMock.expectOne("/api/auth/login");
    expect(req.request.method).toBe("POST");
    expect(req.request.body).toEqual({
      email: "doctor@medipulse.io",
      password: "Password@123",
    });

    const mockSession: AuthSession = {
      token: "jwt-test-token",
      user: {
        id: "usr-doc-01",
        name: "Dr. Kavita Rao",
        email: "doctor@medipulse.io",
        role: "DOCTOR",
        department: "Cardiology",
      },
    };

    req.flush(mockSession);
    await fixture.whenStable();

    expect(authService.isAuthenticated()).toBe(true);
    expect(authService.currentUser()?.role).toBe("DOCTOR");
  });

  it("should render an accessible error alert when login fails with 401", async () => {
    const submitBtn = compiled.querySelector(
      ".submit-btn",
    ) as HTMLButtonElement;
    submitBtn.click();

    const req = httpMock.expectOne("/api/auth/login");
    req.flush(
      { message: "Invalid clinical credentials" },
      { status: 401, statusText: "Unauthorized" },
    );

    await fixture.whenStable();

    const alert = compiled.querySelector('[role="alert"]');
    expect(alert?.textContent.trim()).toContain("Invalid clinical credentials");
    expect(authService.isAuthenticated()).toBe(false);
  });
});
