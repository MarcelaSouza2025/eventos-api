import { Router } from "express";
import { authMiddleware } from "../../middlewares/authMiddleware";
import { requireAdmin } from "../../middlewares/roleMiddleware";
import {
  createEvent,
  listEvents,
  getEvent,
  updateEvent,
  deleteEvent,
} from "./events.controller";

const router = Router();

/**
 * Rotas de eventos
 * - Admin → pode criar, atualizar e deletar eventos
 * - User  → pode apenas listar e visualizar eventos
 */

// ➕ Criar evento (admin)
router.post("/", authMiddleware, requireAdmin, createEvent);

// 📋 Listar eventos (user ou admin)
router.get("/", authMiddleware, listEvents);

// 🔍 Buscar evento por ID (user ou admin)
router.get("/:id", authMiddleware, getEvent);

// ✏️ Atualizar evento (admin)
router.patch("/:id", authMiddleware, requireAdmin, updateEvent);

// ❌ Deletar evento (admin)
router.delete("/:id", authMiddleware, requireAdmin, deleteEvent);

export default router;
