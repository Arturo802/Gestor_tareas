import express from "express";
import { authMiddleware } from "../middleware/authMiddleware.js";
import {
  obtenerRecordatoriosPendientes,
  marcarRecordatorioComoEnviado
} from "../controllers/reminderController.js";

const router = express.Router();

router.get("/pending", authMiddleware, obtenerRecordatoriosPendientes);
router.post("/:taskId/mark-sent", authMiddleware, marcarRecordatorioComoEnviado);

export default router;
