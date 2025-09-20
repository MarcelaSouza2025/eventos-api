import { Router } from "express";
import { authMiddleware } from "../../middlewares/authMiddleware";
import { requireAdmin } from "../../middlewares/roleMiddleware";
import {
  addGuest,
  listGuests,
  updateGuest,
  deleteGuest,
} from "./guests.controller";

const router = Router();

router.post("/:id/guests", authMiddleware, requireAdmin, addGuest);
router.get("/:id/guests", authMiddleware, requireAdmin, listGuests);
router.patch("/guests/:guestId", authMiddleware, updateGuest);
router.delete("/guests/:guestId", authMiddleware, requireAdmin, deleteGuest);

export default router;
