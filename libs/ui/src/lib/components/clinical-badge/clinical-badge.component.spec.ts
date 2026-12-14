import { ComponentFixture, TestBed } from "@angular/core/testing";

import { ClinicalBadgeComponent } from "./clinical-badge.component";

describe("ClinicalBadgeComponent", () => {
  let component: ClinicalBadgeComponent;
  let fixture: ComponentFixture<ClinicalBadgeComponent>;
  let element: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ClinicalBadgeComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ClinicalBadgeComponent);
    component = fixture.componentInstance;
    element = fixture.nativeElement;

    fixture.componentRef.setInput("label", "Stable");
    await fixture.whenStable();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });

  it("should display the provided label text", () => {
    expect(element.textContent?.trim()).toContain("Stable");
  });

  it("should apply the critical styling class when severity changes", async () => {
    fixture.componentRef.setInput("label", "Critical");
    fixture.componentRef.setInput("tone", "Critical");

    await fixture.whenStable();

    expect(element.textContent?.trim()).toContain("Critical");
    expect(
      element
        .querySelector(".mp-badge")
        ?.classList.contains("mp-badge--Critical"),
    ).toBe(true);
  });
});
