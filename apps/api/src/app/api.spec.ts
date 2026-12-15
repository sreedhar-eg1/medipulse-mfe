import { describe, beforeEach, it, expect } from "vitest";
import { Express } from "express";
import request from "supertest";

import { createApp } from "./create-app";
import { ClinicalDataStore } from "./data/in-memory.store";

describe("MediPulse Clinical REST API (Vitest + Supertest)", () => {
  let app: Express;

  beforeEach(() => {
    app = createApp(new ClinicalDataStore());
  });

  it("should authenticate valid doctor credentials and return a JWT session", async () => {
    const res = await request(app).post("/api/auth/login").send({
      email: "doctor@medipulse.io",
      password: "Password@123",
    });

    expect(res.status).toBe(200);
    expect(res.body.token).toBeTruthy();
    expect(res.body.user).toEqual({
      id: "usr-doc-01",
      name: "Dr. Kavita Rao",
      email: "doctor@medipulse.io",
      role: "DOCTOR",
      department: "Cardiology",
    });
  });

  it("should reject unauthenticated access to protected appointment slots with 401", async () => {
    const res = await request(app).get("/api/appointments/slots");
    expect(res.status).toBe(401);
  });

  it("should enforce RBAC: allow DOCTOR to view clinical vitals but deny access to billing invoices with 403", async () => {
    const res = await request(app).post("/api/auth/login").send({
      email: "doctor@medipulse.io",
      password: "Password@123",
    });

    expect(res.status).toBe(200);

    const decodedToken: string = res.body.token;

    const vitalsRes = await request(app)
      .get("/api/clinical/vitals")
      .set("Authorization", `Bearer ${decodedToken}`);
    expect(vitalsRes.status).toBe(200);
    expect(Array.isArray(vitalsRes.body)).toBe(true);

    const billingRes = await request(app)
      .get("/api/billing/invoices")
      .set("Authorization", `Bearer ${decodedToken}`);
    expect(billingRes.status).toBe(403);
  });

  it("should allow booking an available slot and prevent double-booking with 409", async () => {
    const res = await request(app).post("/api/auth/login").send({
      email: "nurse@medipulse.io",
      password: "Password@123",
    });
    const token: string = res.body.token;

    const firstBook = await request(app)
      .post("/api/appointments/slots/slot-101/book")
      .set("Authorization", `Bearer ${token}`)
      .send({ patientName: "Meera Krishnan", patientMrn: "MRN-4012" });

    expect(firstBook.status).toBe(200);
    expect(firstBook.body.booked).toBe(true);
    expect(firstBook.body.patientName).toBe("Meera Krishnan");

    const duplicateBook = await request(app)
      .post("/api/appointments/slots/slot-101/book")
      .set("Authorization", `Bearer ${token}`)
      .send({ patientName: "Another Patient" });

    expect(duplicateBook.status).toBe(409);
  });
});
