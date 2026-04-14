import Task from "../models/Task.js";
import ErrorResponse from "../utils/ErrorResponse.js";

// GET /reminders/pending
export const obtenerRecordatoriosPendientes = async (req, res, next) => {
  try {
    const ahora = new Date();

    const tareas = await Task.find({
      userId: req.userId,
      reminderAt: { $lte: ahora },
      reminderSent: false,
      completed: false
    }).sort({ reminderAt: 1 });

    res.json(tareas);
  } catch (error) {
    next(error);
  }
};

// POST /reminders/:taskId/mark-sent
export const marcarRecordatorioComoEnviado = async (req, res, next) => {
  try {
    const { taskId } = req.params;

    const tarea = await Task.findOneAndUpdate(
      { _id: taskId, userId: req.userId },
      { reminderSent: true },
      { new: true }
    );

    if (!tarea) {
      throw new ErrorResponse("Tarea no encontrada o no pertenece al usuario", 404);
    }

    res.json({ mensaje: "Recordatorio marcado como enviado" });
  } catch (error) {
    next(error);
  }
};
