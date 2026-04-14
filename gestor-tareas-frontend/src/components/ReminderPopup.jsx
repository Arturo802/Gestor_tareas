export default function ReminderPopup({ reminders, onMark }) {
  if (!reminders || reminders.length === 0) return null;

  return (
    <div className="reminder-popup">
      <h4>Recordatorios pendientes</h4>

      {reminders.map((r) => (
        <div key={r._id} className="reminder-item">
          <p>{r.text}</p>
          <button className="btn btn-neutral" onClick={() => onMark(r._id)}>
            Entendido
          </button>
        </div>
      ))}
    </div>
  );
}
