import "./TaskItem.styles.css";

export default function TaskItem({
  task,
  onToggleComplete,
  onChangePriority,
  onDelete,
  onEdit,
}) {
  return (
    <div className="task-item">
      <input
        type="checkbox"
        className="task-checkbox"
        checked={task.completed}
        onChange={() => onToggleComplete(task)}
      />

      <span className={`task-text ${task.completed ? "completed" : ""}`}>
        {task.text}
      </span>

      <span className={`priority-tag ${task.priority}`}>
        {task.priority}
      </span>

      <div className="priority-buttons">
        <button
          className="priority-btn"
          onClick={() => onChangePriority(task, "low")}
        >
          Low
        </button>

        <button
          className="priority-btn"
          onClick={() => onChangePriority(task, "medium")}
        >
          Med
        </button>

        <button
          className="priority-btn"
          onClick={() => onChangePriority(task, "high")}
        >
          High
        </button>

        <button
          className="priority-btn"
          onClick={() => onEdit(task)}
        >
          Editar
        </button>
      </div>

      <button className="btn btn-danger" onClick={() => onDelete(task._id)}>
        X
      </button>
    </div>
  );
}
