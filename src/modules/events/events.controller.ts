import { Request, Response } from "express";
import { prisma } from "../../lib/prisma";

// ➕ Criar evento (apenas admin)
export async function createEvent(req: Request, res: Response) {
  try {
    const { title, description, location, startsAt, endsAt } = req.body;
    const ownerId = req.userId;

    if (!ownerId) {
      return res.status(401).json({ error: "Usuário não autenticado" });
    }

    const event = await prisma.event.create({
      data: {
        title,
        description,
        location,
        startsAt: new Date(startsAt),
        endsAt: endsAt ? new Date(endsAt) : null,
        ownerId,
      },
    });

    return res.status(201).json(event);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Erro ao criar evento" });
  }
}

// 📋 Listar eventos (qualquer usuário autenticado)
export async function listEvents(req: Request, res: Response) {
  try {
    const events = await prisma.event.findMany({
      include: {
        owner: true,   // 👈 garante que vem o role do dono
        guests: true,
      },
    });
    return res.json(events);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Erro ao listar eventos" });
  }
}

// 🔍 Buscar evento por ID
export async function getEvent(req: Request, res: Response) {
  try {
    const { id } = req.params;
    const event = await prisma.event.findUnique({
      where: { id },
      include: {
        owner: true,   // 👈 inclui role também
        guests: true,
      },
    });

    if (!event) {
      return res.status(404).json({ error: "Evento não encontrado" });
    }

    return res.json(event);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Erro ao buscar evento" });
  }
}

// ✏️ Atualizar evento (apenas admin)
export async function updateEvent(req: Request, res: Response) {
  try {
    const { id } = req.params;
    const { title, description, location, startsAt, endsAt } = req.body;

    const updated = await prisma.event.update({
      where: { id },
      data: {
        title,
        description,
        location,
        startsAt: startsAt ? new Date(startsAt) : undefined,
        endsAt: endsAt ? new Date(endsAt) : undefined,
      },
      include: { owner: true }, // 👈 inclui owner completo
    });

    return res.json(updated);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Erro ao atualizar evento" });
  }
}

// ❌ Deletar evento (apenas admin)
export async function deleteEvent(req: Request, res: Response) {
  try {
    const { id } = req.params;
    await prisma.event.delete({ where: { id } });
    return res.json({ message: "Evento deletado com sucesso" });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Erro ao deletar evento" });
  }
}
