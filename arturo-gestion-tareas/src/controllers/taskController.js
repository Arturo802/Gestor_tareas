import Task from "../models/Task.js";
import ErrorResponse from "../utils/ErrorResponse.js";

// POST /tasks
export const crearTask = async (req, res, next) => {
  try {
    const { listId, text, priority, reminderAt, createdFrom } = req.body;

    if (!listId) throw new ErrorResponse("listId es obligatorio", 400);
    if (!text || text.trim().length < 3)
      throw new ErrorResponse("El texto debe tener al menos 3 caracteres", 400);
    if (createdFrom !== "web-react")
      throw new ErrorResponse('createdFrom debe ser "web-react"', 400);

    const prioridadesValidas = ["low", "medium", "high"];
    if (priority && !prioridadesValidas.includes(priority))
      throw new ErrorResponse("Prioridad no válida", 400);

    let reminderDate = null;
    if (reminderAt) {
      reminderDate = new Date(reminderAt);
      if (isNaN(reminderDate.getTime()) || reminderDate <= new Date())
        throw new ErrorResponse("La fecha de recordatorio debe ser futura", 400);
    }

    const task = await Task.create({
      listId,
      userId: req.userId,
      text,
      priority: priority || "medium",
      reminderAt: reminderDate,
      createdFrom
    });

    res.status(201).json(task);
  } catch (error) {
    next(error);
  }
};

// GET /tasks?listId=...&status=...
export const obtenerTasks = async (req, res, next) => {
  try {
    const { listId, status } = req.query;

    if (!listId) throw new ErrorResponse("listId es obligatorio", 400);

    const filtro = { userId: req.userId, listId };

    if (status && status !== "all") {
      if (status === "pending") filtro.completed = false;
      else if (status === "completed") filtro.completed = true;
      else throw new ErrorResponse("status inválido", 400);
    }

    const tasks = await Task.find(filtro).sort({ createdAt: -1 });
    res.json(tasks);
  } catch (error) {
    next(error);
  }
};

// PATCH /tasks/:id
export const actualizarTask = async (req, res, next) => {
  try {
    const { text, priority, reminderAt, completed, userId, listId, createdAt, createdFrom } = req.body;

    // Campos prohibidos
    if (userId || listId || createdAt || createdFrom)
      throw new ErrorResponse("No puedes modificar campos protegidos", 400);

    const updateData = {};

    if (text !== undefined) {
      if (!text || text.trim().length < 3)
        throw new ErrorResponse("El texto debe tener al menos 3 caracteres", 400);
      updateData.text = text;
    }

    if (priority !== undefined) {
      const prioridadesValidas = ["low", "medium", "high"];
      if (!prioridadesValidas.includes(priority))
        throw new ErrorResponse("Prioridad no válida", 400);
      updateData.priority = priority;
    }

    if (completed !== undefined) updateData.completed = completed;

    if (reminderAt !== undefined) {
      if (reminderAt === null) {
        updateData.reminderAt = null;
        updateData.reminderSent = false;
      } else {
        const reminderDate = new Date(reminderAt);
        if (isNaN(reminderDate.getTime()) || reminderDate <= new Date())
          throw new ErrorResponse("La fecha de recordatorio debe ser futura", 400);
        updateData.reminderAt = reminderDate;
        updateData.reminderSent = false;
      }
    }

    const task = await Task.findOneAndUpdate(
      { _id: req.params.id, userId: req.userId },
      updateData,
      { new: true }
    );

    if (!task) throw new ErrorResponse("Tarea no encontrada", 404);

    res.json(task);
  } catch (error) {
    next(error);
  }
};

// DELETE /tasks/:id
export const eliminarTask = async (req, res, next) => {
  try {
    const task = await Task.findOneAndDelete({
      _id: req.params.id,
      userId: req.userId
    });

    if (!task) throw new ErrorResponse("Tarea no encontrada", 404);

    res.json({ mensaje: "Tarea eliminada correctamente" });
  } catch (error) {
    next(error);
  }
};
