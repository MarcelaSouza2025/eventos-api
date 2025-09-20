import { Request, Response } from "express";
import { prisma } from "../../lib/prisma";

// ➕ Adicionar convidado a um evento (apenas admin)
export async function addGuest(req: Request, res: Response) {
  try {
    const { id } = req.params; // eventId
    const { name, email, phone } = req.body;

    const guest = await prisma.guest.create({
      data: { name, email, phone, eventId: id },
    });

    return res.status(201).json(guest);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Erro ao adicionar convidado" });
  }
}

// 📋 Listar convidados de um evento (apenas admin)
export async function listGuests(req: Request, res: Response) {
  try {
    const { id } = req.params; // eventId
    const guests = await prisma.guest.findMany({ where: { eventId: id } });
    return res.json(guests);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Erro ao listar convidados" });
  }
}

// ✏️ Atualizar status do convidado
export async function updateGuest(req: Request, res: Response) {
  try {
    const { guestId } = req.params;
    const { status } = req.body;
    const userId = req.userId;

    const guest = await prisma.guest.findUnique({
      where: { id: guestId },
      include: {
        event: {
          include: {
            owner: true, // 👈 traz todos os campos do User, incluindo role
          },
        },
      },
    });

    if (!guest) {
      return res.status(404).json({ error: "Convidado não encontrado" });
    }

    // 👑 Admin pode editar qualquer convidado
    if (guest.event.owner.role === "ADMIN") {
      const updated = await prisma.guest.update({
        where: { id: guestId },
        data: { status },
      });
      return res.json(updated);
    }

    // 📧 Convidado pode atualizar o próprio status
    const user = await prisma.user.findUnique({ where: { id: userId } });
    if (user?.email === guest.email) {
      const updated = await prisma.guest.update({
        where: { id: guestId },
        data: { status },
      });
      return res.json(updated);
    }

    return res.status(403).json({ error: "Sem permissão para atualizar convidado" });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Erro ao atualizar convidado" });
  }
}

// ❌ Remover convidado (apenas admin)
export async function deleteGuest(req: Request, res: Response) {
  try {
    const { guestId } = req.params;

    await prisma.guest.delete({ where: { id: guestId } });

    return res.json({ message: "Convidado removido com sucesso" });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Erro ao remover convidado" });
  }
}
