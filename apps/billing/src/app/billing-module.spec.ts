import { TestBed } from "@angular/core/testing";
import { provideRouter, Router } from "@angular/router";
import { RouterTestingHarness } from "@angular/router/testing";

import { appRoutes } from "./app.routes";
import { BillingHomeComponent } from "./components/billing-home/billing-home.component";

describe("BillingModule routing", () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      providers: [provideRouter(appRoutes)],
    }).compileComponents();
  });

  it("should lazy-load BillingModule and render BillingHomeComponent at root path", async () => {
    const harness = await RouterTestingHarness.create();
    const component = await harness.navigateByUrl("/", BillingHomeComponent);

    expect(component).toBeInstanceOf(BillingHomeComponent);
    expect(TestBed.inject(Router).url).toBe("/");
    expect(harness.routeNativeElement?.textContent).toContain(
      "Revenue Cycle & Claims Settlement",
    );
  });
});
