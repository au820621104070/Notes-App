import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import NoteForm from "../components/NoteForm.jsx";
import Navbar from "../components/Navbar.jsx";
import api from "../services/api";

const NoteEditor = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditing = Boolean(id);

  const [noteTitle, setNoteTitle] = useState("");
  const [noteContent, setNoteContent] = useState("");
  const [noteColor, setNoteColor] = useState("#ffffff");
  const [isLoading, setIsLoading] = useState(isEditing);
  const [isSaving, setIsSaving] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem("notenest_theme") === "dark");

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", darkMode ? "dark" : "light");
    localStorage.setItem("notenest_theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  // When editing an existing note, pull its current values into the form.
  useEffect(() => {
    if (!isEditing) return;

    const loadNote = async () => {
      try {
        const response = await api.get(`/notes/${id}`);
        const { note } = response.data;
        setNoteTitle(note.title);
        setNoteContent(note.content);
        setNoteColor(note.color || "#ffffff");
      } catch (error) {
        setErrorMessage(error.message);
      } finally {
        setIsLoading(false);
      }
    };

    loadNote();
  }, [id, isEditing]);

  const handleSave = async () => {
    if (!noteTitle.trim()) {
      setErrorMessage("Every note needs a title.");
      return;
    }

    try {
      setIsSaving(true);
      setErrorMessage("");

      if (isEditing) {
        await api.put(`/notes/${id}`, { title: noteTitle, content: noteContent, color: noteColor });
      } else {
        await api.post("/notes/create", { title: noteTitle, content: noteContent, color: noteColor });
      }

      navigate("/dashboard");
    } catch (error) {
      setErrorMessage(error.message);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div>
      <Navbar darkMode={darkMode} onToggleDarkMode={() => setDarkMode((value) => !value)} />

      <div className="editor-container">
        <div className="editor-toolbar">
          <h2 style={{ margin: 0 }}>{isEditing ? "Edit note" : "New note"}</h2>
          <div className="editor-actions">
            <button className="btn-secondary" onClick={() => navigate("/dashboard")}>
              Cancel
            </button>
            <button className="btn-primary" style={{ width: "auto" }} onClick={handleSave} disabled={isSaving}>
              {isSaving ? "Saving..." : "Save"}
            </button>
          </div>
        </div>

        {errorMessage && <p className="error-text">{errorMessage}</p>}

        {isLoading ? (
          <p className="loading-text">Loading your note...</p>
        ) : (
          <NoteForm
            noteTitle={noteTitle}
            noteContent={noteContent}
            noteColor={noteColor}
            onTitleChange={setNoteTitle}
            onContentChange={setNoteContent}
            onColorChange={setNoteColor}
          />
        )}
      </div>
    </div>
  );
};

export default NoteEditor;
