const NOTE_COLORS = ["#ffffff", "#ffe08a", "#a5d8ff", "#b2f2bb", "#ffc9c9", "#d0bfff"];

const NoteForm = ({
  noteTitle,
  noteContent,
  noteColor,
  onTitleChange,
  onContentChange,
  onColorChange,
}) => {
  return (
    <div className="editor-card">
      <input
        type="text"
        placeholder="Note title"
        value={noteTitle}
        onChange={(event) => onTitleChange(event.target.value)}
      />
      <textarea
        placeholder="Start writing..."
        value={noteContent}
        onChange={(event) => onContentChange(event.target.value)}
      />
      <div className="char-count">{noteContent.length} characters</div>

      <div className="color-swatches">
        {NOTE_COLORS.map((color) => (
          <button
            key={color}
            type="button"
            className={`color-swatch ${noteColor === color ? "active" : ""}`}
            style={{ background: color }}
            onClick={() => onColorChange(color)}
            aria-label={`Choose color ${color}`}
          />
        ))}
      </div>
    </div>
  );
};

export default NoteForm;
