import List from "../models/List.js";
import ErrorResponse from "../utils/ErrorResponse.js";

// POST /lists  Crear lista
export const crearLista = async (req, res, next) => {
  try {
    const { name } = req.body;

    if (!name || name.trim().length < 2) {
      throw new ErrorResponse("El nombre debe tener al menos 2 caracteres", 400);
    }

    const lista = await List.create({
      name,
      userId: req.userId
    });

    res.status(201).json(lista);
  } catch (error) {
    next(error);
  }
};

// GET /lists  Listas del usuario autenticado
export const obtenerListas = async (req, res, next) => {
  try {
    const listas = await List.find({ userId: req.userId }).sort({ createdAt: -1 });
    res.json(listas);
  } catch (error) {
    next(error);
  }
};

// PATCH /lists/:id  Renombrar lista
export const actualizarLista = async (req, res, next) => {
  try {
    const { name } = req.body;

    if (!name || name.trim().length < 2) {
      throw new ErrorResponse("El nombre debe tener al menos 2 caracteres", 400);
    }

    const lista = await List.findOneAndUpdate(
      { _id: req.params.id, userId: req.userId },
      { name },
      { new: true }
    );

    if (!lista) {
      throw new ErrorResponse("Lista no encontrada o no pertenece al usuario", 404);
    }

    res.json(lista);
  } catch (error) {
    next(error);
  }
};

// DELETE /lists/:id  Eliminar lista
export const eliminarLista = async (req, res, next) => {
  try {
    const lista = await List.findOneAndDelete({
      _id: req.params.id,
      userId: req.userId
    });

    if (!lista) {
      throw new ErrorResponse("Lista no encontrada o no pertenece al usuario", 404);
    }

    res.json({ mensaje: "Lista eliminada correctamente" });
  } catch (error) {
    next(error);
  }
};
