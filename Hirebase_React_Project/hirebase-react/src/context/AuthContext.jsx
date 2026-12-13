// CONTEXT API - the logged-in user is needed by many pages (Navbar, Home, Seeker, PostJob...).
// Instead of passing it through props everywhere ("prop drilling"),
// we put it in a Context and any component can read it with useAuth().
import { createContext, useContext, useState, useEffect } from "react";
import {
  getStoredUser, storeCurrentUser, clearCurrentUser,
  checkLogin, registerUser, getUsers,
} from "../services/storage";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  // Start with the user saved in localStorage (if any)
  const [user, setUser] = useState(() => getStoredUser());

  // Our CSS shows/hides "Sign in" vs "Logout" using this attribute on <html>
  useEffect(() => {
    document.documentElement.setAttribute("data-user-logged-in", user ? "true" : "false");
  }, [user]);

  function login(email, password) {
    const result = checkLogin(email, password);
    if (result.success) {
      setUser(result.user);
      storeCurrentUser(result.user);
    }
    return result;
  }

  function register(data) {
    const result = registerUser(data);
    if (result.success) {
      setUser(result.user);
      storeCurrentUser(result.user);
    }
    return result;
  }

  // One-click demo accounts: "seeker" or "provider"
  function demoLogin(role) {
    const demo = getUsers().find((u) => u.role === role);
    setUser(demo);
    storeCurrentUser(demo);
    return demo;
  }

  function logout() {
    setUser(null);
    clearCurrentUser();
  }

  return (
    <AuthContext.Provider value={{ user, login, register, demoLogin, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

// Small helper so components can write  const { user } = useAuth();
export const useAuth = () => useContext(AuthContext);
