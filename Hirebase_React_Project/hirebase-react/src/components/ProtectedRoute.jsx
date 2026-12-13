// PROTECTED ROUTE - only lets the right kind of user see a page.
//   - not logged in      -> redirect to /signin
//   - wrong account type -> show a short message
//   - correct user       -> show the page (children)
import { Navigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function ProtectedRoute({ role, children }) {
  const { user } = useAuth();

  if (!user) {
    return <Navigate to="/signin" replace />;
  }

  if (role && user.role !== role) {
    const needed = role === "provider" ? "Job Provider (recruiter)" : "Job Seeker (candidate)";
    return (
      <main style={{ maxWidth: 560, margin: "60px auto", padding: "0 20px", textAlign: "center" }}>
        <h1 style={{ marginBottom: 12 }}>Wrong account type</h1>
        <p style={{ color: "var(--color-text-muted)", marginBottom: 20 }}>
          This page is only for a {needed} account. You are signed in as {user.name}.
        </p>
        <Link to="/" className="btn-signup">Back to home</Link>
      </main>
    );
  }

  return children;
}

export default ProtectedRoute;
