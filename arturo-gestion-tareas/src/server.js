import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { connectDB } from "./config/db.js";

import authRoutes from "./routes/authRoutes.js";
import listRoutes from "./routes/listRoutes.js";
import taskRoutes from "./routes/taskRoutes.js";
import reminderRoutes from "./routes/reminderRoutes.js";
import { errorHandler } from "./middleware/errorHandler.js";



// Cargar variables de entorno
dotenv.config();

// Inicializar app
const app = express();

// Middlewares globales
app.use(cors());
app.use(express.json());

// Conectar a la base de datos
connectDB();

// Ruta de prueba
app.get("/", (req, res) => {
  res.send("Servidor funcionando correctamente");
});

// Rutas principales
app.use("/auth", authRoutes);
app.use("/lists", listRoutes);
app.use("/tasks", taskRoutes);

// Rutas de recordatorios
app.use("/reminders", reminderRoutes);


// Middleware de manejo de errores siempre va al final
app.use(errorHandler);

// Levanta el  servidor
const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`Servidor escuchando en http://localhost:${PORT}`);
});
