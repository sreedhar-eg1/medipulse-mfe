import { ComponentFixture, TestBed } from "@angular/core/testing";
import { CommonModule } from "@angular/common";
import { inject } from "@angular/core";

import { ClinicalEventBusService } from "@medipulse/events";

import { BillingHomeComponent } from "./billing-home.component";

describe("BillingHomeComponent (Classic NgModule + Jest)", () => {
  let fixture: ComponentFixture<BillingHomeComponent>;
  let eventBus: ClinicalEventBusService;
  let compiled: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [BillingHomeComponent],
      imports: [CommonModule],
    });

    eventBus = inject(ClinicalEventBusService);
    fixture = TestBed.createComponent(BillingHomeComponent);
    await fixture.whenStable();
    compiled = fixture.nativeElement as HTMLElement;
  });

  it("should render the Revenue Cycle header and track shared event counts", async () => {
    expect(compiled.querySelector("h2")?.textContent.trim()).toBe(
      "Revenue Cycle & Claims Settlement",
    );
    expect(compiled.textContent).toContain(
      "Recent Cross-Module Events Tracked: 0",
    );

    eventBus.dispatch(
      "APPOINTMENT_BOOKED",
      {
        appointmentId: "apt-1",
        patientId: "pat-1",
        doctorName: "Dr. Rao",
        consultationFee: 900,
      },
      "appointments",
    );

    await fixture.whenStable();
    expect(compiled.textContent).toContain(
      "Recent Cross-Module Events Tracked: 1",
    );
  });
});
