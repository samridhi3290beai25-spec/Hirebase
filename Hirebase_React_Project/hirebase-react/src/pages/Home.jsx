// HOME PAGE - hero search, image slider, categories and the job board.
// This is the biggest page, so it shows most of the React ideas:
//   useState   -> search text, filters, tabs, saved jobs, popup
//   useEffect  -> read ?q= from the URL, "/" keyboard shortcut, clear logout message
//   useRef     -> focus the search box
//   useMemo    -> filtering + sorting the list only when something changes
//   useCallback-> stable functions for save / apply
//   lists      -> jobs.map(), categories.map(), skills.map()
//   conditional rendering -> loading skeletons, empty message, banners
import { useState, useEffect, useRef, useMemo, useCallback } from "react";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";
import "../styles/Index.css";
import "../styles/jobs.css";
import useJobs from "../hooks/useJobs";
import useLocalStorage from "../hooks/useLocalStorage";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import { getSavedIds, toggleSaved, getApplications } from "../services/storage";
import JobCard from "../components/JobCard";
import ApplyModal from "../components/ApplyModal";
import ImageSlider from "../components/ImageSlider";
import SalaryEstimator from "../components/SalaryEstimator";

// Data that never changes lives outside the component (arrays of objects)
const categories = [
  { name: "Design", icon: "🎨" },
  { name: "Engineering", icon: "💻" },
  { name: "Marketing", icon: "📈" },
  { name: "Support", icon: "🎧" },
];
const quickTags = ["React", "Designer", "Node.js", "DevOps"];
const skillList = ["All", "React", "Node.js", "Python", "Figma", "TypeScript"];
const workTypes = ["Remote", "Hybrid", "On-site"];
const jobTypes = ["Full-time", "Contract", "Internship"];
const stats = [
  { number: "12.4k+", label: "Active Roles" },
  { number: "500+", label: "Verified Employers" },
  { number: "98%", label: "Match Accuracy" },
];

function Home() {
  const { user } = useAuth();
  const { showToast } = useToast();
  const location = useLocation();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  // ----- data from the "server" (Promise inside the custom hook) -----
  const { jobs, loading, error } = useJobs();

  // ----- state -----
  const [search, setSearch] = useState(searchParams.get("q") || "");
  const [locationType, setLocationType] = useState("");
  const [expLevel, setExpLevel] = useState("");
  const [category, setCategory] = useState(null);
  const [tab, setTab] = useState("all");
  const [selectedWork, setSelectedWork] = useState(workTypes);   // checked boxes
  const [selectedTypes, setSelectedTypes] = useState(jobTypes);
  const [minSalary, setMinSalary] = useState(40);
  const [skill, setSkill] = useState("All");
  const [sort, setSort] = useState("match");
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [applyingTo, setApplyingTo] = useState(null);            // job shown in the popup
  const [showBanner, setShowBanner] = useState(Boolean(location.state?.loggedOut));
  const [recent, setRecent] = useLocalStorage("hb_recent_searches_v2", []);

  const isSeeker = user?.role === "seeker";
  const [savedIds, setSavedIds] = useState([]);
  const [appliedIds, setAppliedIds] = useState([]);

  // useRef -> a direct handle to the search <input> so we can focus it
  const searchRef = useRef(null);
  const boardRef = useRef(null);

  // ----- effects -----

  // Load saved/applied jobs whenever the logged-in user changes
  useEffect(() => {
    if (isSeeker) {
      setSavedIds(getSavedIds(user.id));
      setAppliedIds(getApplications().filter((a) => a.candidateId === user.id).map((a) => a.jobId));
    } else {
      setSavedIds([]);
      setAppliedIds([]);
      setTab("all");
    }
  }, [user, isSeeker]);

  // Pressing "/" jumps to the search box
  useEffect(() => {
    function handleKey(e) {
      if (e.key === "/" && document.activeElement.tagName !== "INPUT" && document.activeElement.tagName !== "TEXTAREA") {
        e.preventDefault();
        searchRef.current?.focus();
      }
    }
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  // After showing the "logged out" banner, remove the message from the browser history
  useEffect(() => {
    if (location.state?.loggedOut) {
      navigate("/", { replace: true, state: null });
    }
  }, [location.state, navigate]);

  // ----- derived data (useMemo = only recalculate when the listed values change) -----
  const visibleJobs = useMemo(() => {
    const q = search.toLowerCase().trim();

    const filtered = jobs.filter((job) => {
      if (tab === "saved" && !savedIds.includes(job.id)) return false;
      if (tab === "applied" && !appliedIds.includes(job.id)) return false;
      if (!selectedWork.includes(job.worktype)) return false;
      if (!selectedTypes.includes(job.jobtype)) return false;
      if (job.salaryMax < minSalary) return false;
      if (skill !== "All" && !job.skills.includes(skill)) return false;
      if (category && job.category !== category) return false;
      if (locationType && job.worktype !== locationType) return false;
      if (expLevel && job.experience !== expLevel) return false;
      if (q) {
        const text = [job.title, job.company, job.summary, job.location, job.category, ...job.skills].join(" ").toLowerCase();
        if (!text.includes(q)) return false;
      }
      return true;
    });

    // copy with [...] before sorting so we never change the original array
    const sorted = [...filtered];
    if (sort === "newest") sorted.sort((a, b) => a.postedDaysAgo - b.postedDaysAgo);
    else if (sort === "salary") sorted.sort((a, b) => b.salaryMax - a.salaryMax);
    else sorted.sort((a, b) => b.match - a.match);
    return sorted;
  }, [jobs, tab, savedIds, appliedIds, selectedWork, selectedTypes, minSalary, skill, category, locationType, expLevel, search, sort]);

  // Autocomplete: job titles and company names that match what is typed
  const suggestions = useMemo(() => {
    const q = search.toLowerCase().trim();
    if (q.length < 2) return [];
    const titles = jobs.filter((j) => j.title.toLowerCase().includes(q)).map((j) => ({ text: j.title, type: "Role" }));
    const companies = jobs.filter((j) => j.company.toLowerCase().includes(q)).map((j) => ({ text: j.company, type: "Company" }));
    const all = [...titles, ...companies];
    // remove duplicates and keep the first 6
    return all.filter((s, i) => all.findIndex((x) => x.text === s.text) === i).slice(0, 6);
  }, [search, jobs]);

  // ----- event handlers -----

  function toggleInList(list, setList, value) {
    // if it is already in the list remove it, otherwise add it
    setList(list.includes(value) ? list.filter((v) => v !== value) : [...list, value]);
  }

  function saveRecent(term) {
    const t = term.trim();
    if (t.length < 2) return;
    setRecent([t, ...recent.filter((r) => r.toLowerCase() !== t.toLowerCase())].slice(0, 5));
  }

  function runSearch(term) {
    setSearch(term);
    saveRecent(term);
    setShowSuggestions(false);
    boardRef.current?.scrollIntoView({ behavior: "smooth" });
  }

  function handleSearchSubmit(e) {
    e.preventDefault();
    runSearch(search);
  }

  function resetFilters() {
    setSelectedWork(workTypes);
    setSelectedTypes(jobTypes);
    setMinSalary(40);
    setSkill("All");
    setCategory(null);
    setSearch("");
    setLocationType("");
    setExpLevel("");
    showToast("Filters reset");
  }

  const handleSave = useCallback(
    (jobId) => {
      if (!user) return showToast("Please sign in as a Job Seeker to bookmark jobs", "error");
      if (!isSeeker) return showToast("Employer accounts cannot bookmark jobs", "error");
      const nowSaved = toggleSaved(user.id, jobId);
      setSavedIds(getSavedIds(user.id));
      showToast(nowSaved ? "★ Job saved to your bookmarks" : "Job removed from saved jobs");
    },
    [user, isSeeker, showToast]
  );

  const handleApply = useCallback(
    (job) => {
      if (!user) {
        showToast("Please sign in as a Job Seeker to apply", "error");
        navigate("/signin");
        return;
      }
      if (!isSeeker) return showToast("Employer accounts cannot apply for jobs", "error");
      if (appliedIds.includes(job.id)) return showToast("You already applied for this role", "error");
      setApplyingTo(job);
    },
    [user, isSeeker, appliedIds, showToast, navigate]
  );

  const countBy = (field, value) => jobs.filter((j) => j[field] === value).length;

  return (
    <>
      {/* Conditional rendering: the banner only exists when showBanner is true */}
      {showBanner && (
        <div className="logout-banner">
          <p>✓ You have been successfully logged out</p>
          <button type="button" aria-label="Close message" onClick={() => setShowBanner(false)}>&times;</button>
        </div>
      )}

      <main>
        {/* ---------- Hero ---------- */}
        <section className="hero">
          <div className="eyebrow"><span>🔥</span> 12,480 open roles today</div>
          <h1>
            {isSeeker ? `Welcome back, ${user.name.split(" ")[0]}! ` : ""}
            Find work that <span className="highlight">actually fits</span> your life
          </h1>
          <p className="hero-subtext">Search verified listings by title, skill, department, or experience level. Updated every hour.</p>

          <div className="search-form-wrap">
            <form className="search-form" onSubmit={handleSearchSubmit}>
              <div className="search-segment">
                <span className="search-segment-icon">💼</span>
                <label htmlFor="job-search" className="sr-only">Job title or keyword</label>
                <input
                  ref={searchRef}
                  type="text"
                  id="job-search"
                  placeholder="Role, skill, or company..."
                  autoComplete="off"
                  value={search}
                  onChange={(e) => { setSearch(e.target.value); setShowSuggestions(true); }}
                  onFocus={() => setShowSuggestions(true)}
                  onBlur={() => setTimeout(() => setShowSuggestions(false), 150)}
                />

                {showSuggestions && (suggestions.length > 0 || (search === "" && recent.length > 0)) && (
                  <div className="search-suggestions">
                    {search === "" ? (
                      <>
                        <div className="recent-head">
                          <span>Recent searches</span>
                          <button type="button" className="recent-clear" onClick={() => setRecent([])}>Clear all</button>
                        </div>
                        {recent.map((term) => (
                          <div key={term} className="search-suggestion-item" onMouseDown={() => runSearch(term)}>
                            <span>🕘 {term}</span>
                          </div>
                        ))}
                      </>
                    ) : (
                      suggestions.map((s) => (
                        <div key={s.text} className="search-suggestion-item" onMouseDown={() => runSearch(s.text)}>
                          <span>💼 {s.text}</span>
                          <span className="search-suggestion-badge">{s.type}</span>
                        </div>
                      ))
                    )}
                  </div>
                )}
              </div>

              <div className="search-segment">
                <span className="search-segment-icon">📍</span>
                <select className="search-location" aria-label="Location type" value={locationType} onChange={(e) => setLocationType(e.target.value)}>
                  <option value="">Any Location</option>
                  <option value="Remote">Remote Only</option>
                  <option value="Hybrid">Hybrid</option>
                  <option value="On-site">On-site</option>
                </select>
              </div>

              <div className="search-segment">
                <span className="search-segment-icon">🎓</span>
                <select className="search-exp" aria-label="Experience level" value={expLevel} onChange={(e) => setExpLevel(e.target.value)}>
                  <option value="">All Experience</option>
                  <option value="entry">Entry Level (0-2 yrs)</option>
                  <option value="mid">Mid Level (3-5 yrs)</option>
                  <option value="senior">Senior (5-8 yrs)</option>
                </select>
              </div>

              <button type="submit" className="search-btn">Search Jobs 🔍</button>
            </form>
          </div>

          <div className="quick-tags">
            <span>Popular:</span>
            {quickTags.map((tag) => (
              <button key={tag} className="quick-tag" type="button" onClick={() => runSearch(tag)}>{tag}</button>
            ))}
          </div>

          <div className="hero-stats">
            {stats.map((s) => (
              <div className="stat-item" key={s.label}>
                <div className="stat-number">{s.number}</div>
                <div className="stat-label">{s.label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* ---------- Image slider (images come from an array) ---------- */}
        <ImageSlider />

        {/* ---------- Categories ---------- */}
        <section className="categories-container" aria-label="Browse by category">
          <div className="categories-head"><h2>Browse by Department</h2></div>
          <div className="categories">
            {categories.map((c) => {
              const n = countBy("category", c.name);
              return (
                <button
                  key={c.name}
                  type="button"
                  className="category-card"
                  style={category === c.name ? { borderColor: "var(--color-accent)" } : undefined}
                  onClick={() => { setCategory(category === c.name ? null : c.name); boardRef.current?.scrollIntoView({ behavior: "smooth" }); }}
                >
                  <div className="category-icon">{c.icon}</div>
                  <h2>{c.name}</h2>
                  <p>{n} active role{n === 1 ? "" : "s"}</p>
                </button>
              );
            })}
          </div>
        </section>

        {/* ---------- Job board ---------- */}
        <section className="jobs-board" ref={boardRef}>
          <div className="jobs-board-head">
            <h2>Explore open roles{category ? ` · ${category}` : ""}</h2>
            <div className="jobs-tabs" role="tablist">
              <button className={`tab-btn ${tab === "all" ? "active" : ""}`} type="button" onClick={() => setTab("all")}>
                All jobs <span className="tab-count">{jobs.length}</span>
              </button>
              <button className={`tab-btn ${tab === "saved" ? "active" : ""}`} type="button" onClick={() => setTab("saved")}>
                Saved <span className="tab-count">{savedIds.length}</span>
              </button>
              <button className={`tab-btn ${tab === "applied" ? "active" : ""}`} type="button" onClick={() => setTab("applied")}>
                Applied <span className="tab-count">{appliedIds.length}</span>
              </button>
            </div>
          </div>

          <div className="jobs-layout">
            {/* Filters */}
            <aside className="jobs-filters">
              <div className="filters-card">
                <div className="filters-head">
                  <h3>Filters</h3>
                  <button className="reset-btn" type="button" onClick={resetFilters}>Reset All</button>
                </div>

                <div className="filter-group">
                  <div className="filter-label">Work location</div>
                  {workTypes.map((w) => (
                    <label className="checkbox-row" key={w}>
                      <input type="checkbox" checked={selectedWork.includes(w)} onChange={() => toggleInList(selectedWork, setSelectedWork, w)} />
                      {w} <span className="count-pill">{countBy("worktype", w)}</span>
                    </label>
                  ))}
                </div>

                <div className="filter-group">
                  <div className="filter-label">Employment type</div>
                  {jobTypes.map((t) => (
                    <label className="checkbox-row" key={t}>
                      <input type="checkbox" checked={selectedTypes.includes(t)} onChange={() => toggleInList(selectedTypes, setSelectedTypes, t)} />
                      {t}
                    </label>
                  ))}
                </div>

                <div className="filter-group">
                  <div className="filter-label">Minimum salary</div>
                  <input type="range" className="range-slider" min="40" max="220" step="10" value={minSalary} onChange={(e) => setMinSalary(Number(e.target.value))} />
                  <div className="range-values">
                    <span>$40k</span>
                    <span>${minSalary}k+ / yr</span>
                    <span>$220k</span>
                  </div>
                </div>

                <div className="filter-group">
                  <div className="filter-label">Required Skill</div>
                  <div className="skill-pills">
                    {skillList.map((s) => (
                      <span key={s} className={`skill-pill ${skill === s ? "active" : ""}`} onClick={() => setSkill(s)}>{s}</span>
                    ))}
                  </div>
                </div>
              </div>

              <SalaryEstimator />
            </aside>

            {/* Results */}
            <div className="jobs-main">
              <div className="jobs-toolbar">
                <span className="jobs-result-count">
                  {loading ? "Loading roles…" : `${visibleJobs.length} role${visibleJobs.length === 1 ? "" : "s"}`}
                </span>
                <label className="sort-label">
                  Sort by
                  <select value={sort} onChange={(e) => setSort(e.target.value)}>
                    <option value="match">Best match</option>
                    <option value="newest">Most recent</option>
                    <option value="salary">Highest salary</option>
                  </select>
                </label>
              </div>

              <div className="job-grid">
                {loading &&
                  // show 6 grey placeholder cards while the Promise is still loading
                  Array.from({ length: 6 }, (_, i) => (
                    <article className="job-card skeleton-card" key={i} aria-hidden="true">
                      <div className="job-card-top">
                        <div style={{ flex: 1 }}>
                          <span className="sk sk-title"></span>
                          <span className="sk sk-meta"></span>
                        </div>
                        <span className="sk sk-star"></span>
                      </div>
                      <div className="sk-tags"><span className="sk sk-pill"></span><span className="sk sk-pill sk-pill-wide"></span></div>
                      <span className="sk sk-line"></span>
                      <div className="sk-actions"><span className="sk sk-btn"></span><span className="sk sk-btn"></span></div>
                    </article>
                  ))}

                {!loading &&
                  visibleJobs.map((job) => (
                    <JobCard
                      key={job.id}
                      job={job}
                      saved={savedIds.includes(job.id)}
                      applied={appliedIds.includes(job.id)}
                      onSave={handleSave}
                      onApply={handleApply}
                    />
                  ))}
              </div>

              {error && <p className="empty-state">⚠️ {error}</p>}

              {!loading && !error && visibleJobs.length === 0 && (
                <p className="empty-state">
                  {tab === "all"
                    ? "No roles match your current filters — try widening your search or resetting filters."
                    : `You have no ${tab} jobs yet.`}
                </p>
              )}
            </div>
          </div>
        </section>
      </main>

      {applyingTo && (
        <ApplyModal
          job={applyingTo}
          onClose={() => setApplyingTo(null)}
          onApplied={(app) => setAppliedIds([...appliedIds, app.jobId])}
        />
      )}
    </>
  );
}

export default Home;
