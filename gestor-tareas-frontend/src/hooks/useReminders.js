import { useEffect, useState } from "react";
import api from "../api/axios";

export function useReminders(setError) {
  const [reminders, setReminders] = useState([]);

  // Cargar recordatorios pendientes
  const loadReminders = async () => {
    try {
      const res = await api.get("/reminders/pending");
      setReminders(res.data);
    } catch (err) {
      setError("Error al obtener recordatorios");
    }
  };

  // Marcar recordatorio como enviado
  const markAsSent = async (id) => {
    try {
      await api.post(`/reminders/${id}/mark-sent`);
      setReminders((prev) => prev.filter((r) => r._id !== id));
    } catch (err) {
      setError("Error al marcar recordatorio como enviado");
    }
  };

  // Intervalo automático
  useEffect(() => {
    loadReminders(); // cargar al inicio

    const interval = setInterval(() => {
      loadReminders();
    }, 20000);

    return () => clearInterval(interval);
  }, []);

  return {
    reminders,
    loadReminders,
    markAsSent,
    setReminders,
  };
}
