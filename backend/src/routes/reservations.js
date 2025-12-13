import { Router } from "express";
import pkg from "@prisma/client";
const { PrismaClient } = pkg;

const prisma = new PrismaClient();
const router = Router();

const allowedStatuses = ["PENDING", "APPROVED", "REJECTED", "CANCELLED", "ACTIVE", "COMPLETED"];

function canAccess(req, reservation) {
  return req.user.role === "ADMIN" || reservation.userId === req.user.id;
}

router.post("/", async (req, res) => {
  const { equipmentId, startAt, endAt } = req.body;

  const start = new Date(startAt);
  const end = new Date(endAt);
  if (isNaN(start) || isNaN(end) || start >= end) return res.status(400).json({ error: "Invalid dates" });

  const equipment = await prisma.equipment.findUnique({ where: { id: Number(equipmentId) } });
  if (!equipment || !equipment.isActive) return res.status(404).json({ error: "Equipment not available" });

  const reservation = await prisma.reservation.create({
    data: { userId: req.user.id, equipmentId: Number(equipmentId), startAt: start, endAt: end }
  });

  await prisma.usageLog.create({ data: { reservationId: reservation.id, action: "CREATED" } });

  res.status(201).json(reservation);
});

router.get("/", async (req, res) => {
  const where = req.user.role === "ADMIN" ? {} : { userId: req.user.id };
  const reservations = await prisma.reservation.findMany({
    where,
    include: { equipment: true },
    orderBy: { createdAt: "desc" }
  });
  res.json(reservations);
});

router.get("/:id", async (req, res) => {
  const id = Number(req.params.id);
  const reservation = await prisma.reservation.findUnique({
    where: { id },
    include: { equipment: true, usageLogs: { orderBy: { createdAt: "desc" } } }
  });
  if (!reservation) return res.status(404).json({ error: "Not found" });
  if (!canAccess(req, reservation)) return res.status(403).json({ error: "Forbidden" });
  res.json(reservation);
});

router.patch("/:id", async (req, res) => {
  const id = Number(req.params.id);
  const existing = await prisma.reservation.findUnique({ where: { id } });
  if (!existing) return res.status(404).json({ error: "Not found" });
  if (!canAccess(req, existing)) return res.status(403).json({ error: "Forbidden" });

  if (req.user.role !== "ADMIN" && existing.status !== "PENDING") {
    return res.status(400).json({ error: "Cannot edit after validation" });
  }

  const data = {};
  if (req.body.startAt) data.startAt = new Date(req.body.startAt);
  if (req.body.endAt) data.endAt = new Date(req.body.endAt);

  if (data.startAt && isNaN(data.startAt)) return res.status(400).json({ error: "Invalid startAt" });
  if (data.endAt && isNaN(data.endAt)) return res.status(400).json({ error: "Invalid endAt" });
  if (data.startAt && data.endAt && data.startAt >= data.endAt) return res.status(400).json({ error: "Invalid dates" });

  const updated = await prisma.reservation.update({ where: { id }, data });
  await prisma.usageLog.create({ data: { reservationId: id, action: "UPDATED" } });

  res.json(updated);
});

router.delete("/:id", async (req, res) => {
  const id = Number(req.params.id);
  const existing = await prisma.reservation.findUnique({ where: { id } });
  if (!existing) return res.status(404).json({ error: "Not found" });
  if (!canAccess(req, existing)) return res.status(403).json({ error: "Forbidden" });

  if (req.user.role === "ADMIN") {
    await prisma.reservation.delete({ where: { id } });
    return res.status(204).send();
  }

  const cancelled = await prisma.reservation.update({ where: { id }, data: { status: "CANCELLED" } });
  await prisma.usageLog.create({ data: { reservationId: id, action: "CANCELLED" } });

  res.json(cancelled);
});

router.patch("/:id/status", async (req, res) => {
  if (req.user.role !== "ADMIN") return res.status(403).json({ error: "Forbidden" });

  const id = Number(req.params.id);
  const { status, notes } = req.body;

  if (!allowedStatuses.includes(status)) return res.status(400).json({ error: "Invalid status" });

  const updated = await prisma.reservation.update({ where: { id }, data: { status } });
  await prisma.usageLog.create({ data: { reservationId: id, action: `STATUS_${status}`, notes: notes ?? null } });

  res.json(updated);
});

export default router;
