import { Request, Response, NextFunction } from "express";
import { verifyToken, Role } from "../lib/auth";
import { prisma } from "../lib/prisma";

export interface AuthedRequest extends Request { user?: { id: string; email: string; role: Role }; }

// Always reload the role: a changed role or deleted account invalidates old permissions.
export async function authRequired(req: AuthedRequest, res: Response, next: NextFunction) {
  const header = req.headers.authorization;
  if (!header?.startsWith("Bearer ")) return res.status(401).json({ error: "احراز هویت لازم است" });
  let sub: string;
  try { sub = verifyToken(header.slice(7)).sub; } catch { return res.status(401).json({ error: "توکن نامعتبر است" }); }
  try {
    const user = await prisma.user.findUnique({where:{id:sub},select:{id:true,email:true,role:true}});
    if (!user) return res.status(401).json({error:'حساب کاربری وجود ندارد'});
    req.user = user;
    return next();
  } catch (error) { return next(error); }
}
export function requireRole(...roles: Role[]) {
  return (req: AuthedRequest, res: Response, next: NextFunction) => {
    if (!req.user) return res.status(401).json({ error: "احراز هویت لازم است" });
    if (!roles.includes(req.user.role)) return res.status(403).json({ error: "دسترسی ندارید" });
    return next();
  };
}
export const adminOnly = requireRole("ADMIN", "CEO");
