import express from "express";
import { authMiddleware } from "../middleware/authMiddleware.js";
import {
  crearTask,
  obtenerTasks,
  actualizarTask,
  eliminarTask
} from "../controllers/taskController.js";

const router = express.Router();

router.post("/", authMiddleware, crearTask);
router.get("/", authMiddleware, obtenerTasks);
router.patch("/:id", authMiddleware, actualizarTask);
router.delete("/:id", authMiddleware, eliminarTask);

export default router;
