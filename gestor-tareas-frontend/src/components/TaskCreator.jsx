import { useState } from "react";

export default function TaskCreator({ onCreate }) {
  const [text, setText] = useState("");
  const [priority, setPriority] = useState("medium");
  const [reminderAt, setReminderAt] = useState("");
  const [error, setError] = useState("");

  const handleCreate = () => {
    if (!text.trim()) {
      setError("El campo tarea es obligatorio");
      return;
    }

    setError("");

    onCreate({
      text,
      priority,
      reminderAt: reminderAt || null,
    });

    setText("");
    setPriority("medium");
    setReminderAt("");
  };

  return (
    <div className="task-creator">

      <div className="task-input-group">
        <label className="task-label">Tarea</label>
        <input
          placeholder="Nueva tarea"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        {error && <p className="task-error">{error}</p>}
      </div>

      <div className="task-input-group">
        <label className="task-label">Prioridad</label>
        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
        >
          <option value="low">Baja</option>
          <option value="medium">Media</option>
          <option value="high">Alta</option>
        </select>
      </div>

      <div className="task-input-group">
        <label className="task-label">Recordatorio</label>
        <input
          type="datetime-local"
          value={reminderAt}
          onChange={(e) => setReminderAt(e.target.value)}
        />
      </div>

      <button className="btn btn-primary" onClick={handleCreate}>
        Crear
      </button>
    </div>
  );
}
