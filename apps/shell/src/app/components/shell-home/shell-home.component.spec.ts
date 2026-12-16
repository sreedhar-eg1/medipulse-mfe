import { describe, beforeEach } from "vitest";

import { ComponentFixture, TestBed } from "@angular/core/testing";
import { ShellHomeComponent } from "./shell-home.component";

import { AuthService } from "@medipulse/auth";
import { provideRouter } from "@angular/router";
import { provideHttpClient } from "@angular/common/http";
import { provideHttpClientTesting } from "@angular/common/http/testing";

describe("ShellHomeComponent (Vitest)", () => {
  let fixture: ComponentFixture<ShellHomeComponent>;
  let authService: AuthService;
  let compiled: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ShellHomeComponent],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting(),
      ],
    }).compileComponents();

    authService = TestBed.inject(AuthService);
    fixture = TestBed.createComponent(ShellHomeComponent);
    await fixture.whenStable();
    compiled = fixture.nativeElement as HTMLElement;
  });

  it("should render Clinician Sign In form when user is not authenticated", () => {
    expect(compiled.querySelector("mp-clinical-login")).not.toBeNull();
    expect(compiled.querySelector(".module-grid")).toBeNull();
  });

  it("should render all three clinical workspace module cards after authentication", async () => {
    authService.setSession({
      token: "jwt-123",
      user: {
        id: "usr-doc-01",
        name: "Dr. Kavita Rao",
        email: "doctor@medipulse.io",
        role: "DOCTOR",
        department: "Cardiology",
      },
    });

    await fixture.whenStable();

    expect(compiled.querySelector("mp-clinical-login")).toBeNull();

    const cards = Array.from(compiled.querySelectorAll(".module-card"));
    expect(cards).toHaveLength(3);
    expect(compiled.textContent).toContain("Dr. Kavita Rao");
  });
});
