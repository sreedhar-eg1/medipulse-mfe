import { describe, it, vi } from "vitest";
import * as nativeFederation from "@angular-architects/native-federation";
import { Routes } from "@angular/router";
import { appRoutes } from "./app.routes";

vi.mock("@angular-architects/native-federation", () => ({
  loadRemoteModule: vi.fn(),
}));

describe("Shell Application Routes (Federation Contract)", () => {
  afterEach(() => {
    vi.clearAllMocks();
  });

  it("should dynamically load the appointments remote ./Routes entry", async () => {
    const mockRemoteRoutes: Routes = [{ path: "mock-slot", children: [] }];
    const loadRemoteSpy = vi
      .spyOn(nativeFederation, "loadRemoteModule")
      .mockResolvedValue({ APPOINTMENTS_ROUTES: mockRemoteRoutes });

    const appointmentsRoute = appRoutes.find((r) => r.path === "appointments");
    expect(appointmentsRoute).toBeDefined();
    expect(appointmentsRoute?.loadChildren).toBeDefined();

    const resolvedRoutes = await appointmentsRoute!.loadChildren!();

    expect(loadRemoteSpy).toHaveBeenCalledTimes(1);
    expect(loadRemoteSpy).toHaveBeenCalledWith({
      remoteName: "appointments",
      exposedModule: "./Routes",
    });
    expect(resolvedRoutes).toEqual(mockRemoteRoutes);
  });

  it("should dynamically load the billing remote ./Module NgModule entry", async () => {
    class MockBillingModule {}
    const loadRemoteSpy = vi
      .spyOn(nativeFederation, "loadRemoteModule")
      .mockResolvedValue({ BillingModule: MockBillingModule });

    const billingRoute = appRoutes.find((r) => r.path === "billing");
    expect(billingRoute).toBeDefined();
    expect(billingRoute?.loadChildren).toBeDefined();

    const resolvedModule = await billingRoute!.loadChildren!();

    expect(loadRemoteSpy).toHaveBeenCalledTimes(1);
    expect(loadRemoteSpy).toHaveBeenCalledWith({
      remoteName: "billing",
      exposedModule: "./Module",
    });
    expect(resolvedModule).toBe(MockBillingModule);
  });

  it("should fall back to RemoteUnavailableComponent when a remote export is missing", async () => {
    const errorSpy = vi.spyOn(console, "error").mockImplementation(() => undefined);
    vi.spyOn(nativeFederation, "loadRemoteModule").mockResolvedValue({});

    const billingRoute = appRoutes.find((r) => r.path === "billing");
    const fallbackRoutes = (await billingRoute!.loadChildren!()) as Routes;

    expect(fallbackRoutes).toHaveLength(1);
    expect(fallbackRoutes[0]?.path).toBe("");
    expect(fallbackRoutes[0]?.component).toBeDefined();
    errorSpy.mockRestore();
  });

  it("should redirect unknown wildcard paths back to root", () => {
    const wildcardRoute = appRoutes.find((r) => r.path === "**");
    expect(wildcardRoute?.redirectTo).toBe("");
  });
});
