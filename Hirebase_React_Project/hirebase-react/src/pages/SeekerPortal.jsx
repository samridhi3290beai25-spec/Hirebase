// SEEKER PORTAL - protected page (only for Job Seeker accounts, see App.jsx).
// Shows: profile card, chosen job, a big controlled application form, and "My applications".
import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import "../styles/seeker.css";
import useJobs from "../hooks/useJobs";
import FormField from "../components/FormField";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import { submitApplication } from "../services/api";
import { getApplications, getSavedIds } from "../services/storage";

const skillOptions = ["React", "TypeScript", "Node.js", "Python", "GraphQL", "AWS / Cloud"];

function statusBadge(status) {
  if (status === "Accepted") return "badge-green";
  if (status === "Shortlisted" || status === "Interview Scheduled") return "badge-teal";
  if (status === "Rejected") return "badge-amber";
  return "badge-indigo";
}

function SeekerPortal() {
  const { user } = useAuth();
  const { showToast } = useToast();
  const { jobs, loading } = useJobs();
  const [searchParams] = useSearchParams();
  const profile = user.profile || {};

  const [jobId, setJobId] = useState(searchParams.get("job") || "");
  const [myApps, setMyApps] = useState([]);
  const [savedCount, setSavedCount] = useState(0);
  const [sending, setSending] = useState(false);
  const [errors, setErrors] = useState({});

  // The form starts with the profile data of the logged-in user (pre-filled)
  const [form, setForm] = useState({
    name: user.name,
    email: user.email,
    phone: profile.phone || "",
    location: profile.location || "",
    title: profile.title || "",
    experience: profile.experience || "3-5",
    expectedSalary: profile.expectedSalary || "",
    noticePeriod: profile.noticePeriod || "30days",
    resumeUrl: profile.resumeUrl || "",
    coverNote: "",
    skills: profile.skills || [],
  });

  // load my applications + saved count
  useEffect(() => {
    setMyApps(getApplications().filter((a) => a.candidateId === user.id));
    setSavedCount(getSavedIds(user.id).length);
  }, [user]);

  const openJobs = jobs.filter((j) => j.status !== "Closed");
  const job = openJobs.find((j) => j.id === jobId) || openJobs[0];
  const alreadyApplied = job && myApps.some((a) => a.jobId === job.id);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  }

  function toggleSkill(skill) {
    const has = form.skills.includes(skill);
    setForm({ ...form, skills: has ? form.skills.filter((s) => s !== skill) : [...form.skills, skill] });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const newErrors = {};
    if (!form.name.trim()) newErrors.name = "Name is required.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) newErrors.email = "Enter a valid email.";
    if (!form.phone.trim()) newErrors.phone = "Phone is required.";
    if (!form.resumeUrl.trim()) newErrors.resumeUrl = "Resume link is required.";
    if (form.coverNote.trim().length < 10) newErrors.coverNote = "Write at least 10 characters.";
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    setSending(true);
    try {
      const app = await submitApplication(job, user, form);   // Promise + await
      setMyApps([app, ...myApps]);
      setForm({ ...form, coverNote: "" });
      showToast(`✓ Application sent to ${job.company}`);
    } catch (err) {
      showToast(err.message, "error");
    } finally {
      setSending(false);
    }
  }

  const initials = user.name.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase();

  return (
    <main className="seeker-main">
      <section className="seeker-hero">
        <h1>Job Seeker Application Portal</h1>
        <p>Submit your application directly to hiring teams and track every status in one place.</p>
      </section>

      {/* Profile card */}
      <div className="role-overview-card" style={{ marginBottom: 28, padding: "24px 32px", position: "static" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 16 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div className="profile-avatar" style={{ width: 36, height: 36, fontSize: 14, display: "flex", alignItems: "center", justifyContent: "center" }}>{initials}</div>
            <div>
              <h2 style={{ fontSize: 20, fontWeight: 800, margin: 0 }}>{user.name}</h2>
              <p style={{ color: "var(--color-text-muted)", fontSize: 13, marginTop: 2 }}>
                {profile.title || "Candidate"} · {profile.location || "Location not set"}
              </p>
            </div>
          </div>
          <div style={{ display: "flex", gap: 16 }}>
            <div style={{ textAlign: "center", background: "var(--color-bg)", padding: "10px 18px", borderRadius: "var(--radius-md)", border: "1px solid var(--color-border)" }}>
              <div style={{ fontSize: 20, fontWeight: 800, color: "var(--color-accent)" }}>{myApps.length}</div>
              <div style={{ fontSize: 12, color: "var(--color-text-muted)", fontWeight: 600 }}>Applications</div>
            </div>
            <div style={{ textAlign: "center", background: "var(--color-bg)", padding: "10px 18px", borderRadius: "var(--radius-md)", border: "1px solid var(--color-border)" }}>
              <div style={{ fontSize: 20, fontWeight: 800, color: "var(--color-teal)" }}>{savedCount}</div>
              <div style={{ fontSize: 12, color: "var(--color-text-muted)", fontWeight: 600 }}>Saved Roles</div>
            </div>
          </div>
        </div>
      </div>

      {loading && <p>Loading roles…</p>}

      {!loading && job && (
        <div className="seeker-grid">
          {/* Left: chosen role */}
          <div className="role-overview-card">
            <div style={{ marginBottom: 16, paddingBottom: 12, borderBottom: "1px solid var(--color-border)" }}>
              <label htmlFor="role-select" style={{ fontSize: 11, fontWeight: 800, textTransform: "uppercase", letterSpacing: 0.6, color: "var(--color-accent)" }}>
                Select role to apply for
              </label>
              <select id="role-select" value={job.id} onChange={(e) => setJobId(e.target.value)} style={{ width: "100%", marginTop: 6, padding: "10px 12px", fontSize: 13, fontWeight: 600, borderRadius: "var(--radius-sm)" }}>
                {openJobs.map((j) => (
                  <option key={j.id} value={j.id}>{j.title} — {j.company} (${j.salaryMin}k - ${j.salaryMax}k)</option>
                ))}
              </select>
            </div>

            <div className="role-header">
              <div>
                <h2>{job.title}</h2>
                <p className="company-sub">{job.company} &middot; {job.location}</p>
              </div>
              <span className="role-badge badge-teal">${job.salaryMin}k &ndash; ${job.salaryMax}k</span>
            </div>

            <div className="role-badges">
              <span className="role-badge badge-indigo">{job.jobtype}</span>
              <span className="role-badge badge-teal">{job.worktype}</span>
              <span className="role-badge badge-green">{job.category}</span>
            </div>

            <div className="role-section">
              <h3>Role Summary</h3>
              <p>{job.summary}</p>
            </div>
            <div className="role-section">
              <h3>Key Responsibilities</h3>
              <ul>{job.responsibilities.map((r) => <li key={r}>{r}</li>)}</ul>
            </div>
            <div className="role-section">
              <h3>Requirements</h3>
              <ul>{job.qualifications.map((q) => <li key={q}>{q}</li>)}</ul>
            </div>
          </div>

          {/* Right: form */}
          <div className="application-form-card">
            <div className="form-head">
              <h2>Apply For This Position</h2>
              <p>Your profile details are already filled in. Check them and submit.</p>
            </div>

            <form onSubmit={handleSubmit} noValidate>
              <div className="form-section-title">1. Personal Information</div>
              <div className="form-grid-2">
                <FormField label="Full Name *" id="name" value={form.name} onChange={handleChange} error={errors.name} />
                <FormField label="Email Address *" id="email" type="email" value={form.email} onChange={handleChange} error={errors.email} />
              </div>
              <div className="form-grid-2">
                <FormField label="Phone Number *" id="phone" type="tel" value={form.phone} onChange={handleChange} error={errors.phone} />
                <FormField label="Current Location" id="location" value={form.location} onChange={handleChange} />
              </div>

              <div className="form-section-title">2. Professional Details</div>
              <div className="form-grid-2">
                <FormField label="Current Role / Title" id="title" value={form.title} onChange={handleChange} />
                <FormField label="Total Experience" id="experience" as="select" value={form.experience} onChange={handleChange}>
                  <option value="1-3">1 - 3 Years</option>
                  <option value="3-5">3 - 5 Years</option>
                  <option value="5-8">5 - 8 Years</option>
                  <option value="8+">8+ Years</option>
                </FormField>
              </div>
              <div className="form-grid-2">
                <FormField label="Expected Salary ($ / yr)" id="expectedSalary" type="number" value={form.expectedSalary} onChange={handleChange} />
                <FormField label="Notice Period" id="noticePeriod" as="select" value={form.noticePeriod} onChange={handleChange}>
                  <option value="immediate">Immediate</option>
                  <option value="15days">15 Days</option>
                  <option value="30days">30 Days</option>
                  <option value="60days">60+ Days</option>
                </FormField>
              </div>

              <div className="form-section-title">3. Key Skills</div>
              <div className="skills-grid">
                {skillOptions.map((s) => (
                  <label className="checkbox-item" key={s}>
                    <input type="checkbox" checked={form.skills.includes(s)} onChange={() => toggleSkill(s)} /> {s}
                  </label>
                ))}
              </div>

              <div className="form-section-title">4. Cover Note &amp; Resume</div>
              <FormField label="Resume / CV Link *" id="resumeUrl" type="url" value={form.resumeUrl} onChange={handleChange} error={errors.resumeUrl} />
              <FormField label="Why are you interested in this role? *" id="coverNote" as="textarea" rows={4} value={form.coverNote} onChange={handleChange} error={errors.coverNote} />

              {alreadyApplied && <p className="status-msg" style={{ color: "var(--color-accent)" }}>ℹ️ You have already applied for this role.</p>}

              <button type="submit" className="submit-btn" disabled={sending || alreadyApplied}>
                {sending ? "Sending..." : alreadyApplied ? "Already Applied" : "Submit Application to Hiring Manager"}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* My applications */}
      <div className="role-overview-card" style={{ marginTop: 36, position: "static" }}>
        <div className="form-head">
          <h2>My Applied Jobs &amp; Status Tracker</h2>
          <p>Track your submitted applications and decisions from hiring managers.</p>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 14, marginTop: 20 }}>
          {myApps.length === 0 && (
            <p style={{ textAlign: "center", padding: 24, color: "var(--color-text-muted)", border: "1px dashed var(--color-border)", borderRadius: "var(--radius-sm)" }}>
              You have not submitted any applications yet.
            </p>
          )}
          {myApps.map((app) => (
            <div key={app.id} style={{ background: "var(--color-bg)", border: "1px solid var(--color-border)", borderRadius: "var(--radius-sm)", padding: 18 }}>
              <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 8 }}>
                <div>
                  <h3 style={{ fontSize: 16, fontWeight: 700, margin: 0 }}>{app.jobTitle || "Application"}</h3>
                  <p style={{ fontSize: 13, color: "var(--color-text-muted)", marginTop: 3 }}>
                    {app.company} &middot; Applied on {new Date(app.appliedAt).toLocaleDateString()}
                  </p>
                </div>
                <span className={`role-badge ${statusBadge(app.status)}`} style={{ fontSize: 12, padding: "4px 12px", alignSelf: "flex-start" }}>● {app.status}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}

export default SeekerPortal;
