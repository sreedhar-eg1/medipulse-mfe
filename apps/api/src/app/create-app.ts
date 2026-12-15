import express, { Express, Request, Response } from "express";
import helmet from "helmet";
import cors from "cors";

import { ClinicalDataStore } from "./data/in-memory.store";
import {
  AuthenticatedRequest,
  authenticateJwt,
  requireRoles,
  signClinicalToken,
} from "./middleware/auth.middleware";
import { DoctorSlotEntity } from "./models/domain.model";

export function createApp(store = new ClinicalDataStore()): Express {
  const app = express();

  app.use(helmet());
  app.use(cors());
  app.use(express.json());

  // 1. Health Check
  app.get("/api/health", (_req: Request, res: Response) => {
    res.json({ status: "ok", service: "medipulse-api" });
  });

  // 2. Authentication Endpoint
  app.post("/api/auth/login", (req: Request, res: Response) => {
    const { email, password } = req.body as {
      email?: string;
      password?: string;
    };

    if (!email || !password) {
      res.status(400).json({ message: "Email and password are required" });
      return;
    }

    const user = store.users.find(
      (user) =>
        user.email.toLowerCase() === email.toLowerCase() &&
        user.password === password,
    );
    if (!user) {
      res.status(400).json({ message: "Invalid clinical credentials" });
      return;
    }

    const token = signClinicalToken({
      sub: user.id,
      department: user.department,
      email: user.email,
      name: user.name,
      role: user.role,
    });

    res.json({
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        department: user.department,
      },
    });
  });

  // 3. Appointments Endpoints (All authenticated staff)
  app.get(
    "/api/appointments/slots",
    authenticateJwt,
    (_req: AuthenticatedRequest, res: Response) => {
      res.json(store.slots);
    },
  );

  app.post(
    "/api/appointments/slots/:id/book",
    authenticateJwt,
    (req: Request, res: Response) => {
      const storeId = req.params["id"];
      const { patientMrn, patientName } = req.body as {
        patientName?: string;
        patientMrn?: string;
      };

      const slotIndex = store.slots.findIndex((slot) => slot.id === storeId);
      if (slotIndex === -1) {
        res.status(404).json({ message: "Consultation slot not found" });
        return;
      }

      const existing = store.slots[slotIndex];
      if (existing.booked) {
        res
          .status(409)
          .json({ message: "Consultation slot is already booked" });
        return;
      }

      const updatedSlot: DoctorSlotEntity = {
        ...existing,
        booked: true,
        patientName: patientName ?? "Walk-In Patient",
        patientMrn:
          patientMrn ?? `MRN-${Math.floor(1000 + Math.random() * 9000)}`,
      };
      store.slots[slotIndex] = updatedSlot;

      res.json(updatedSlot);
    },

    // 4. Clinical EHR Vitals Endpoints (Restricted to DOCTOR, NURSE, ADMIN)
    app.get(
      "/api/clinical/vitals",
      authenticateJwt,
      requireRoles(["DOCTOR", "NURSE", "ADMIN"]),
      (_req: Request, res: Response) => {
        res.json(store.vitals);
      },
    ),

    // 5. Billing & Claims Endpoints (Restricted to BILLING_OFFICER, ADMIN)
    app.get(
      "/api/billing/invoices",
      authenticateJwt,
      requireRoles(["BILLING_OFFICER", "ADMIN"]),
      (_req: Request, res: Response) => {
        res.json(store.invoices);
      },
    ),
  );

  return app;
}
