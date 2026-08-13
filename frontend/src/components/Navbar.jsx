import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

const Navbar = ({ darkMode, onToggleDarkMode }) => {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <span className="navbar-brand">NoteNest</span>
      <div className="navbar-actions">
        <button className="icon-btn" onClick={onToggleDarkMode}>
          {darkMode ? "Light mode" : "Dark mode"}
        </button>
        <button className="icon-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
