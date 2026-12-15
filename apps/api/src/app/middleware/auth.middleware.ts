import { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";

import { ClinicalRole, JwtUserPayload } from "../models/domain.model";

const JWT_SECRET =
  process.env["JWT_SECRET"] ?? "medipulse-clinical-dev-secret-2026";

export interface AuthenticatedRequest extends Request {
  user?: JwtUserPayload;
}

export function signClinicalToken(payload: JwtUserPayload): string {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: "8h" });
}

export function authenticateJwt(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction,
): void {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer")) {
    res
      .status(401)
      .json({ message: "Missing or malformed Authorization header" });
    return;
  }

  const token = authHeader.slice("Bearer ".length).trim();

  try {
    const decoded = jwt.verify(token, JWT_SECRET) as JwtUserPayload;
    req.user = decoded;
    next();
  } catch {
    res
      .status(401)
      .json({ message: "Invalid or expired clinical session token" });
  }
}

export function requireRoles(allowedRoles: readonly ClinicalRole[]) {
  return (
    req: AuthenticatedRequest,
    res: Response,
    next: NextFunction,
  ): void => {
    if (!req.user) {
      res.status(401).json({ message: "Authentication required" });
      return;
    }

    if (!allowedRoles.includes(req.user.role)) {
      res.status(403).json({
        message: `Access denied for role ${req.user.role}`,
      });
      return;
    }

    next();
  };
}
