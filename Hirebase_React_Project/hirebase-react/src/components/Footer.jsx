import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer>
      <div className="footer-brand">
        <img src="/images/logo.svg" alt="Hirebase" width="24" height="24" />
        <span>Hirebase</span>
      </div>
      <p>&copy; 2026 Hirebase Inc. All rights reserved.</p>
      <nav className="footer-links" aria-label="Footer Navigation">
        <Link to="/">Home</Link>
        <Link to="/suggestions">Suggestions</Link>
        <Link to="/notifications">Notifications</Link>
        <Link to="/seeker">Seeker Portal</Link>
        <Link to="/post-job">Post a Job</Link>
        <Link to="/about">About us</Link>
        <Link to="/contact">Contact us</Link>
      </nav>
    </footer>
  );
}

export default Footer;
