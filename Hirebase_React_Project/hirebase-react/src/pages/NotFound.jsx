// 404 PAGE - shown for any URL that does not match a route (path="*").
import { Link } from "react-router-dom";

function NotFound() {
  return (
    <main style={{ maxWidth: 560, margin: "80px auto", padding: "0 20px", textAlign: "center" }}>
      <div style={{ fontSize: 72, fontWeight: 800, color: "var(--color-accent)" }}>404</div>
      <h1 style={{ margin: "8px 0 12px" }}>Page not found</h1>
      <p style={{ color: "var(--color-text-muted)", marginBottom: 24 }}>
        The page you are looking for does not exist or has been moved.
      </p>
      <Link to="/" className="btn-signup">Go back home</Link>
    </main>
  );
}

export default NotFound;
