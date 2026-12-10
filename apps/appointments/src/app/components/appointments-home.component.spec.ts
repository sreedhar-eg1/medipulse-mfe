import { ComponentFixture, TestBed } from "@angular/core/testing";

import { AppointmentsHomeComponent } from "./appointments-home.component";

describe("Appointments Home Component", () => {
  let fixture: ComponentFixture<AppointmentsHomeComponent>;
  let compiled: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppointmentsHomeComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(AppointmentsHomeComponent);
    await fixture.whenStable();
    compiled = fixture.nativeElement as HTMLElement;
  });

  it("should display the initial available slot count computed from signals", () => {
    const pill = compiled.querySelector(".counter-pill")?.textContent.trim();
    expect(pill).toBe("Available Slots: 2 / 3");
  });

  it("should render all doctor slot cards with accurate booking button states", () => {
    const cards = Array.from(compiled.querySelectorAll(".slot-card"));
    expect(cards).toHaveLength(3);

    const buttons = cards.map(
      (card) => card.querySelector("button") as HTMLButtonElement,
    );

    expect(buttons[0].disabled).toBe(false);
    expect(buttons[0].textContent.trim()).toBe("Reserve Slot");

    expect(buttons[2].disabled).toBe(true);
    expect(buttons[2].textContent.trim()).toBe("Booked");
  });

  it("should book an open slot when Reserve Slot is clicked and update computed count", async () => {
    const firstCardButton = compiled.querySelector(
      ".slot-card button",
    ) as HTMLButtonElement;

    firstCardButton.click();
    await fixture.whenStable();

    expect(firstCardButton.disabled).toBe(true);
    expect(firstCardButton.textContent.trim()).toBe("Booked");

    const updatedPill = compiled
      .querySelector(".counter-pill")
      ?.textContent.trim();
    expect(updatedPill).toBe("Available Slots: 1 / 3");
  });
});
