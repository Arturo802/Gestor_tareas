export const errorHandler = (err, req, res, next) => {
  console.error("Error:", err);

  let statusCode = err.statusCode || 500;
  let message = err.message || "Error interno del servidor";

  // Error de ID invalido (Mongoose CastError)
  if (err.name === "CastError") {
    statusCode = 400;
    message = "ID inválido";
  }

  // Errores de validación de Mongoose
  if (err.name === "ValidationError") {
    statusCode = 400;
    message = Object.values(err.errors).map((e) => e.message);
  }

  // Error de duplicado el email debe ser único
  if (err.code === 11000) {
    statusCode = 400;
    message = "El recurso ya existe y debe ser único";
  }

  res.status(statusCode).json({
    success: false,
    error: message,
  });
};
