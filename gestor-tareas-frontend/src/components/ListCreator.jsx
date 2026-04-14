import { useState } from "react";

export default function ListCreator({ onCreate }) {
  const [name, setName] = useState("");
  const [error, setError] = useState("");

  const handleCreate = () => {
    if (!name.trim()) {
      setError("Debe escribir un nombre para la lista");
      return;
    }

    setError("");
    onCreate(name);
    setName("");
  };

  return (
    <div className="list-creator">
      <div className="list-input-group">
        <input
          placeholder="Nueva lista"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        {error && <p className="list-error">{error}</p>}
      </div>

      <button className="btn btn-primary" onClick={handleCreate}>
        Crear
      </button>
    </div>
  );
}
