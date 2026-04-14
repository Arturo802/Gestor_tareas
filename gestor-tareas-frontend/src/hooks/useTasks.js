import { useState } from "react";
import api from "../api/axios";

export function useTasks(setError) {
  const [tasks, setTasks] = useState([]);
  const [loadingTasks, setLoadingTasks] = useState(false);
  const [selectedList, setSelectedList] = useState(null);

  // Cargar tareas de una lista
  const loadTasks = async (listId) => {
    try {
      setLoadingTasks(true);
      setSelectedList(listId);
      const res = await api.get(`/tasks?listId=${listId}&status=all`);
      setTasks(res.data);
    } catch (err) {
      setError("Error al cargar tareas");
    } finally {
      setLoadingTasks(false);
    }
  };

  // Crear tarea
  const createTask = async ({ text, priority, reminderAt }) => {
    if (!selectedList) {
      setError("Debes seleccionar una lista antes de crear una tarea");
      return;
    }

    if (!text.trim()) {
      setError("El nombre de la tarea es obligatorio");
      return;
    }

    try {
      const body = {
        listId: selectedList,
        text,
        priority,
        reminderAt: reminderAt || null,
        createdFrom: "web-react",
      };

      const res = await api.post("/tasks", body);
      setTasks((prev) => [res.data, ...prev]);
    } catch (err) {
      setError("Error al crear tarea");
    }
  };

  // Completar tarea
  const toggleComplete = async (task) => {
    try {
      const res = await api.patch(`/tasks/${task._id}`, {
        completed: !task.completed,
      });
      setTasks((prev) =>
        prev.map((t) => (t._id === task._id ? res.data : t))
      );
    } catch (err) {
      setError("Error al actualizar tarea");
    }
  };

  // Cambiar prioridad
  const changePriority = async (task, newPriority) => {
    try {
      const res = await api.patch(`/tasks/${task._id}`, {
        priority: newPriority,
      });
      setTasks((prev) =>
        prev.map((t) => (t._id === task._id ? res.data : t))
      );
    } catch (err) {
      setError("Error al cambiar prioridad");
    }
  };

  // Borrar tarea
  const deleteTask = async (taskId) => {
    const ok = window.confirm("¿Seguro que quieres borrar esta tarea?");
    if (!ok) return;

    try {
      await api.delete(`/tasks/${taskId}`);
      setTasks((prev) => prev.filter((t) => t._id !== taskId));
    } catch (err) {
      setError("Error al borrar tarea");
    }
  };

  // Editar tarea
  const editTask = async (taskId, data) => {
    try {
      const res = await api.patch(`/tasks/${taskId}`, data);
      setTasks((prev) =>
        prev.map((t) => (t._id === taskId ? res.data : t))
      );
    } catch (err) {
      setError("Error al editar tarea");
    }
  };

  return {
    tasks,
    loadingTasks,
    selectedList,
    setSelectedList,
    loadTasks,
    createTask,
    toggleComplete,
    changePriority,
    deleteTask,
    editTask,
    setTasks,
  };
}
