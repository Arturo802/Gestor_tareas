import "./ListItem.styles.css";

export default function ListItem({ list, isActive, onSelect, onDelete }) {
  return (
    <div
      className={`list-item ${isActive ? "active" : ""}`}
      onClick={() => onSelect(list._id)}
    >
      <span className="list-name">{list.name}</span>

      <button
        className="btn btn-danger delete-btn"
        onClick={(e) => {
          e.stopPropagation();
          onDelete(list._id);
        }}
      >
        X
      </button>
    </div>
  );
}
