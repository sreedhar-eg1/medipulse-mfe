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

  it("should redirect unknown wildcard paths back to root", () => {
    const wildcardRoute = appRoutes.find((r) => r.path === "**");
    expect(wildcardRoute?.redirectTo).toBe("");
  });
});
