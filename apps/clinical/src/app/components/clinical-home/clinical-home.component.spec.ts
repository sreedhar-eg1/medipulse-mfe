import { describe, beforeEach, it } from "vitest";
import { ComponentFixture, TestBed } from "@angular/core/testing";

import { ClinicalEventBusService } from "@medipulse/events";

import { ClinicalHomeComponent } from "./clinical-home.component";

describe("ClinicalHomeComponent (Vitest)", () => {
  let fixture: ComponentFixture<ClinicalHomeComponent>;
  let eventBus: ClinicalEventBusService;
  let compiled: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ClinicalHomeComponent],
    }).compileComponents();

    eventBus = TestBed.inject(ClinicalEventBusService);
    fixture = TestBed.createComponent(ClinicalHomeComponent);
    await fixture.whenStable();
    compiled = fixture.nativeElement as HTMLElement;
  });

  it("should display empty state when no patient is selected on the shared event bus", () => {
    expect(compiled.textContent).toContain("No Patient Selected");
    expect(compiled.textContent).toContain(
      "Select a patient from the Appointments queue",
    );
  });

  it("should reactively render active patient details when PATIENT_SELECTED fires from another MFE", async () => {
    eventBus.dispatch(
      "PATIENT_SELECTED",
      { patientId: "pat-99", fullName: "Meera Krishnan", mrn: "MRN-4012" },
      "appointments",
    );

    await fixture.whenStable();

    expect(compiled.textContent).toContain("Chart Active");
    expect(compiled.textContent).toContain("Meera Krishnan (MRN-4012)");
  });
});
