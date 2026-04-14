import { useState } from "react";
import "./EditTaskModal.styles.css";

export default function EditTaskModal({ task, onClose, onSave }) {
  const [text, setText] = useState(task.text);
  const [priority, setPriority] = useState(task.priority);
  const [reminderAt, setReminderAt] = useState(
    task.reminderAt ? task.reminderAt.slice(0, 16) : ""
  );

  const handleSave = () => {
    onSave({
      text,
      priority,
      reminderAt: reminderAt || null,
    });
  };

  return (
    <div className="modal-overlay">
      <div className="modal-box">
        <h3>Editar tarea</h3>

        <label>Texto</label>
        <input value={text} onChange={(e) => setText(e.target.value)} />

        <label>Prioridad</label>
        <select value={priority} onChange={(e) => setPriority(e.target.value)}>
          <option value="low">Baja</option>
          <option value="medium">Media</option>
          <option value="high">Alta</option>
        </select>

        <label>Recordatorio</label>
        <input
          type="datetime-local"
          value={reminderAt}
          onChange={(e) => setReminderAt(e.target.value)}
        />

        <div className="modal-buttons">
          <button className="btn btn-primary" onClick={handleSave}>
            Guardar
          </button>
          <button className="btn btn-danger" onClick={onClose}>
            Cancelar
          </button>
        </div>
      </div>
    </div>
  );
}
