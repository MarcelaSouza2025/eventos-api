import { Request, Response, NextFunction } from "express";
import { prisma } from "../lib/prisma";

export async function requireAdmin(req: Request, res: Response, next: NextFunction) {
  if (!req.userId) return res.status(401).json({ error: "Não autenticado" });

  const user = await prisma.user.findUnique({ where: { id: req.userId } });

  if (!user || user.role !== "ADMIN") {
    return res.status(403).json({ error: "Acesso negado: admin somente" });
  }

  next();
}
