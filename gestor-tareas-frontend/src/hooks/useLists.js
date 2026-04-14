import { useState, useEffect } from "react";
import api from "../api/axios";

export function useLists(setError) {
  const [lists, setLists] = useState([]);
  const [loadingLists, setLoadingLists] = useState(false);

  // Cargar listas al inicio
  useEffect(() => {
    const load = async () => {
      try {
        setLoadingLists(true);
        const res = await api.get("/lists");
        setLists(res.data);
      } catch (err) {
        setError("Error al cargar listas");
      } finally {
        setLoadingLists(false);
      }
    };
    load();
  }, [setError]);

  // Crear lista
  const createList = async (name) => {
    if (!name.trim()) return;

    try {
      setLoadingLists(true);
      const res = await api.post("/lists", { name });
      setLists((prev) => [res.data, ...prev]);
    } catch (err) {
      setError("Error al crear lista");
    } finally {
      setLoadingLists(false);
    }
  };

  // Borrar lista
  const deleteList = async (listId) => {
    const ok = window.confirm("¿Seguro que quieres borrar esta lista?");
    if (!ok) return;

    try {
      await api.delete(`/lists/${listId}`);
      setLists((prev) => prev.filter((l) => l._id !== listId));
    } catch (err) {
      setError("Error al borrar lista");
    }
  };

  return {
    lists,
    loadingLists,
    createList,
    deleteList,
    setLists,
  };
}
