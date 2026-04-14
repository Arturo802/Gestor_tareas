import express from "express";
import { authMiddleware } from "../middleware/authMiddleware.js";
import {
  crearLista,
  obtenerListas,
  actualizarLista,
  eliminarLista
} from "../controllers/listController.js";

const router = express.Router();

router.post("/", authMiddleware, crearLista);
router.get("/", authMiddleware, obtenerListas);
router.patch("/:id", authMiddleware, actualizarLista);
router.delete("/:id", authMiddleware, eliminarLista);

export default router;
