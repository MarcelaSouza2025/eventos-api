import { Router } from "express";
import authRoutes from "../modules/auth/auth.routes";
import eventRoutes from "../modules/events/events.routes";
import guestRoutes from "../modules/guests/guests.routes";
import { prisma } from "../lib/prisma";
import { authMiddleware } from "../middlewares/authMiddleware";

const r = Router();

/**
 * 🌐 Rotas principais da API
 */

// Healthcheck (teste rápido da API)
r.get("/health", (req, res) => res.json({ status: "ok" }));

// Autenticação (login, registro)
r.use("/auth", authRoutes);

// Eventos
r.use("/events", eventRoutes);

// Convidados (sempre dependem de eventos)
r.use("/events", guestRoutes);

// Debug: listar usuários (apenas para teste)
r.get("/users", authMiddleware, async (req, res) => {
  const users = await prisma.user.findMany({
    select: { id: true, name: true, email: true, role: true, createdAt: true },
  });
  res.json(users);
});

export default r;
