import { createContext, useContext, useState } from "react";
import api from "../services/api";

const AuthContext = createContext(null);

// Keeping the logged-in user and token in one place means any component
// can ask "who is logged in?" without prop-drilling.
export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(() => {
    const savedUser = localStorage.getItem("notenest_user");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const login = async (email, password) => {
    const response = await api.post("/auth/login", { email, password });
    const { token, user } = response.data;

    localStorage.setItem("notenest_token", token);
    localStorage.setItem("notenest_user", JSON.stringify(user));
    setCurrentUser(user);

    return user;
  };

  const register = async (name, email, password, confirmPassword) => {
    const response = await api.post("/auth/register", {
      name,
      email,
      password,
      confirmPassword,
    });
    const { token, user } = response.data;

    localStorage.setItem("notenest_token", token);
    localStorage.setItem("notenest_user", JSON.stringify(user));
    setCurrentUser(user);

    return user;
  };

  const logout = () => {
    localStorage.removeItem("notenest_token");
    localStorage.removeItem("notenest_user");
    setCurrentUser(null);
  };

  return (
    <AuthContext.Provider value={{ currentUser, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

// Small hook so components can just call useAuth() instead of importing
// both useContext and AuthContext everywhere.
export const useAuth = () => useContext(AuthContext);
