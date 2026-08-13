const formatDate = (isoString) => {
  return new Date(isoString).toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
};

const NoteCard = ({ note, onOpen, onTogglePin, onDelete }) => {
  return (
    <div
      className="note-card"
      style={{ borderTop: `3px solid ${note.color || "var(--border-color)"}` }}
      onClick={() => onOpen(note)}
    >
      <div className="note-card-header">
        <h3>{note.title}</h3>
        <button
          className={`pin-btn ${note.pinned ? "pinned" : ""}`}
          title={note.pinned ? "Unpin note" : "Pin note"}
          onClick={(event) => {
            event.stopPropagation();
            onTogglePin(note);
          }}
        >
          {note.pinned ? "★" : "☆"}
        </button>
      </div>

      <p>{note.content || "This note is empty."}</p>

      <div className="note-card-footer">
        <span>Updated {formatDate(note.updatedAt)}</span>
        <button
          className="pin-btn"
          title="Delete note"
          onClick={(event) => {
            event.stopPropagation();
            onDelete(note);
          }}
        >
          🗑
        </button>
      </div>
    </div>
  );
};

export default NoteCard;
