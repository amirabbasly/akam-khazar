import jwt from "jsonwebtoken";

export type Role =
  | "CUSTOMER" | "INVESTOR" | "BUILDER" | "CONTRACTOR" | "SUPPLIER"
  | "BRAND" | "CONSULTANT" | "EXPERT" | "DEPT_MANAGER" | "CEO" | "ADMIN";

export interface JwtPayload { sub: string; email: string; role: Role; }

const secret = () => process.env.JWT_SECRET ?? "dev-secret-change-me";

export function signToken(p: JwtPayload): string {
  return jwt.sign(p, secret(), { expiresIn: (process.env.JWT_EXPIRES_IN as jwt.SignOptions["expiresIn"]) ?? "7d" });
}

export function verifyToken(token: string): JwtPayload {
  return jwt.verify(token, secret()) as JwtPayload;
}
