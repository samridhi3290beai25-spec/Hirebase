// SUGGESTIONS - company directory with category pills and a search box.
// Same idea as the job board: state for the filters, then .filter() + .map().
import { useState } from "react";
import { Link } from "react-router-dom";
import "../styles/suggestions.css";
import companies from "../data/companies";

const pills = [
  { key: "all", label: "All Companies" },
  { key: "engineering", label: "Engineering & SaaS" },
  { key: "ai", label: "AI & Data Science" },
  { key: "fintech", label: "Fintech & Web3" },
  { key: "design", label: "Design & Creative" },
  { key: "cloud", label: "Cloud & DevOps" },
];

function Suggestions() {
  const [category, setCategory] = useState("all");
  const [query, setQuery] = useState("");

  const shown = companies.filter((c) => {
    const matchesCategory = category === "all" || c.category === category;
    const text = `${c.name} ${c.sub} ${c.desc} ${c.tags.join(" ")}`.toLowerCase();
    return matchesCategory && text.includes(query.toLowerCase());
  });

  return (
    <main className="suggestions-main">
      <section className="suggestions-hero">
        <h1>Company &amp; Role Suggestions</h1>
        <p>Explore top tech employers matched with your skillset, preferred work culture, and compensation expectations.</p>
      </section>

      <div className="filter-bar">
        <div className="category-pills">
          {pills.map((p) => (
            <button key={p.key} className={`cat-pill ${category === p.key ? "active" : ""}`} onClick={() => setCategory(p.key)}>
              {p.label}{p.key === "all" ? ` (${companies.length})` : ""}
            </button>
          ))}
        </div>
        <input
          type="text"
          className="search-company-input"
          placeholder={`Search ${companies.length} companies...`}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      <div className="companies-grid">
        {shown.map((c) => (
          <article className="company-card" key={c.id} style={{ display: "flex" }}>
            <div className="company-card-header">
              <div className="company-logo-badge">{c.icon}</div>
              <div className="company-title-wrap">
                <h3>{c.name}</h3>
                <p>{c.sub}</p>
              </div>
              <span className="rating-badge">★ {c.rating}</span>
            </div>
            <div className="company-tags">
              {c.tags.map((t) => <span className="tag-item" key={t}>{t}</span>)}
            </div>
            <p className="company-desc">{c.desc}</p>
            <div className="company-footer">
              <span className="roles-count">{c.roles} Open Roles</span>
              {/* Link to Home with ?q=... so the search box is pre-filled */}
              <Link to={`/?q=${c.query}`} className="btn-explore">Explore Jobs</Link>
            </div>
          </article>
        ))}
      </div>

      {shown.length === 0 && <p style={{ textAlign: "center", color: "var(--color-text-muted)", marginTop: 30 }}>No companies match your search.</p>}
    </main>
  );
}

export default Suggestions;
