import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar.jsx";
import SearchBar from "../components/SearchBar.jsx";
import NoteCard from "../components/NoteCard.jsx";
import ConfirmDialog from "../components/ConfirmDialog.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import api from "../services/api";

// A friendly, time-aware greeting feels more personal than a static header.
const getGreeting = () => {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 18) return "Good afternoon";
  return "Good evening";
};

const Dashboard = () => {
  const { currentUser } = useAuth();
  const navigate = useNavigate();

  const [notesList, setNotesList] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const [noteToDelete, setNoteToDelete] = useState(null);
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem("notenest_theme") === "dark");

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", darkMode ? "dark" : "light");
    localStorage.setItem("notenest_theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  useEffect(() => {
    const loadNotes = async () => {
      try {
        setIsLoading(true);
        const response = await api.get("/notes");
        setNotesList(response.data.notes);
      } catch (error) {
        setErrorMessage(error.message);
      } finally {
        setIsLoading(false);
      }
    };

    loadNotes();
  }, []);

  const handleTogglePin = async (note) => {
    try {
      const response = await api.put(`/notes/${note._id}`, { pinned: !note.pinned });
      setNotesList((previousNotes) =>
        previousNotes.map((item) => (item._id === note._id ? response.data.note : item))
      );
    } catch (error) {
      setErrorMessage(error.message);
    }
  };

  const handleDeleteNote = async () => {
    if (!noteToDelete) return;

    try {
      await api.delete(`/notes/${noteToDelete._id}`);
      setNotesList((previousNotes) =>
        previousNotes.filter((item) => item._id !== noteToDelete._id)
      );
    } catch (error) {
      setErrorMessage(error.message);
    } finally {
      setNoteToDelete(null);
    }
  };

  const filteredNotes = useMemo(() => {
    if (!searchTerm.trim()) return notesList;

    const lowerSearch = searchTerm.toLowerCase();
    return notesList.filter(
      (note) =>
        note.title.toLowerCase().includes(lowerSearch) ||
        note.content.toLowerCase().includes(lowerSearch)
    );
  }, [notesList, searchTerm]);

  return (
    <div>
      <Navbar darkMode={darkMode} onToggleDarkMode={() => setDarkMode((value) => !value)} />

      <div className="dashboard-container">
        <div className="dashboard-header">
          <h2>
            {getGreeting()}, {currentUser?.name?.split(" ")[0]} 👋
          </h2>
          <p>What's on your mind today?</p>
        </div>

        <div className="dashboard-toolbar">
          <SearchBar value={searchTerm} onChange={setSearchTerm} />
          <button className="btn-add-note" onClick={() => navigate("/notes/new")}>
            + Add Note
          </button>
        </div>

        {errorMessage && <p className="error-text">{errorMessage}</p>}

        {isLoading ? (
          <p className="loading-text">Loading your notes...</p>
        ) : filteredNotes.length === 0 ? (
          <div className="empty-state">
            {searchTerm ? (
              <>
                <h3>No notes match your search.</h3>
                <p>Try a different keyword.</p>
              </>
            ) : (
              <>
                <h3>No notes yet.</h3>
                <p>Capture your first thought and it will appear here.</p>
              </>
            )}
          </div>
        ) : (
          <div className="notes-grid">
            {filteredNotes.map((note) => (
              <NoteCard
                key={note._id}
                note={note}
                onOpen={(selectedNote) => navigate(`/notes/${selectedNote._id}/edit`)}
                onTogglePin={handleTogglePin}
                onDelete={setNoteToDelete}
              />
            ))}
          </div>
        )}
      </div>

      {noteToDelete && (
        <ConfirmDialog
          title="Delete this note?"
          message="Once deleted, this note cannot be recovered."
          onCancel={() => setNoteToDelete(null)}
          onConfirm={handleDeleteNote}
        />
      )}
    </div>
  );
};

export default Dashboard;
