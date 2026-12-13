// NOTIFICATIONS - the list of read messages lives in App.jsx (lifted state)
// and arrives here through PROPS: readIds and onMarkAllRead / onMarkRead.
import { useState } from "react";
import { Link } from "react-router-dom";
import "../styles/notifications.css";
import notifications from "../data/notifications";

const tabs = [
  { key: "all", label: "All Notifications" },
  { key: "suggestion", label: "Company Suggestions" },
  { key: "application", label: "Application Status" },
  { key: "alert", label: "Salary & Market Alerts" },
];

// Turns **bold** text in our data into <strong> tags
function renderBody(text) {
  return text.split("**").map((part, i) => (i % 2 === 1 ? <strong key={i}>{part}</strong> : part));
}

function Notifications({ readIds, onMarkRead, onMarkAllRead }) {
  const [tab, setTab] = useState("all");

  const shown = notifications.filter((n) => tab === "all" || n.type === tab);
  const countFor = (key) => (key === "all" ? notifications.length : notifications.filter((n) => n.type === key).length);

  return (
    <main className="notif-main">
      <div className="notif-hero">
        <div>
          <h1>Notifications &amp; Alerts</h1>
          <p style={{ color: "var(--color-text-muted)", fontSize: 14, marginTop: 4 }}>
            Track company recommendations, application status updates, and salary trends.
          </p>
        </div>
        <button className="btn-mark-read" onClick={onMarkAllRead}>✓ Mark all as read</button>
      </div>

      <div className="notif-tabs">
        {tabs.map((t) => (
          <button key={t.key} className={`notif-tab ${tab === t.key ? "active" : ""}`} onClick={() => setTab(t.key)}>
            {t.label} ({countFor(t.key)})
          </button>
        ))}
      </div>

      <div className="notif-feed">
        {shown.map((n) => {
          const unread = !readIds.includes(n.id);
          return (
            <article key={n.id} className={`notif-card ${unread ? "unread" : ""}`} style={{ display: "flex" }}>
              <div className={`notif-icon icon-${n.type}`}>{n.icon}</div>
              <div className="notif-content">
                <div className="notif-title">{n.title}</div>
                <div className="notif-body">{renderBody(n.body)}</div>
                <div className="notif-time">{n.time}</div>
                {n.link && (
                  <Link to={n.link} className="notif-action-btn" onClick={() => onMarkRead(n.id)}>{n.linkText}</Link>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </main>
  );
}

export default Notifications;
