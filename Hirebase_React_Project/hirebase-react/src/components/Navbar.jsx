// Navbar - shown on every page.
// PROPS: unreadCount comes from App.jsx (lifting state up).
import { NavLink, Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";

// The menu is an array, so we write each link only once and use .map()
const links = [
  { to: "/", label: "Home" },
  { to: "/suggestions", label: "Suggestions" },
  { to: "/notifications", label: "Notifications" },
  { to: "/seeker", label: "Seeker Portal" },
  { to: "/post-job", label: "Post a Job" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

function Navbar({ unreadCount }) {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  const initials = user ? user.name.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase() : "";

  function handleLogout() {
    logout();
    // send a small message to the Home page so it can show the "logged out" banner
    navigate("/", { state: { loggedOut: true } });
  }

  return (
    <header className="header-bar">
      <nav className="navbar">
        <Link to="/" className="brand">
          <img src="/images/logo.svg" alt="Hirebase logo" className="brand-logo" />
          <span>Hirebase</span>
        </Link>

        <ul className="nav-links">
          {links.map((link) => (
            <li key={link.to}>
              {/* NavLink adds the "active-link" class automatically for the current page */}
              <NavLink to={link.to} end className={({ isActive }) => (isActive ? "active-link" : "")}>
                {link.label}
                {/* conditional rendering: show the badge only when there is something unread */}
                {link.to === "/notifications" && unreadCount > 0 && (
                  <span className="nav-notif-badge" style={{ background: "var(--color-accent)", color: "#fff", borderRadius: 10, padding: "1px 6px", fontSize: 11, marginLeft: 6 }}>
                    {unreadCount}
                  </span>
                )}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="nav-controls">
          <ul className="auth-links">
            {user ? (
              <>
                <li className="auth-user">
                  <Link to={user.role === "provider" ? "/post-job" : "/seeker"} className="profile-link">
                    <span className="profile-avatar">{initials}</span>
                    <span>{user.name}</span>
                    <span className="online-dot"></span>
                  </Link>
                </li>
                <li className="auth-user">
                  <button type="button" className="logout-link" onClick={handleLogout} style={{ background: "none", border: "none", cursor: "pointer", font: "inherit" }}>
                    Logout
                  </button>
                </li>
              </>
            ) : (
              <>
                <li className="auth-guest"><NavLink to="/signin" className={({ isActive }) => (isActive ? "active-link" : "")}>Sign in</NavLink></li>
                <li className="auth-guest"><Link to="/signup" className="btn-signup">Sign up</Link></li>
              </>
            )}
          </ul>
          <button type="button" className="theme-toggle-btn" onClick={toggleTheme} aria-label="Toggle dark mode">
            {theme === "dark" ? "☀" : "☾"}
          </button>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
