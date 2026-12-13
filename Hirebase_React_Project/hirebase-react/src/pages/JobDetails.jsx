// JOB DETAILS - DYNAMIC ROUTE.  The URL is /jobs/:jobId  (for example /jobs/j1).
// useParams() reads the jobId from the URL, then we find that job in the list.
import { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import "../styles/Index.css";
import "../styles/jobs.css";
import useJobs from "../hooks/useJobs";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import { getSavedIds, toggleSaved, getApplications } from "../services/storage";
import { tagClass } from "../components/JobCard";
import ApplyModal from "../components/ApplyModal";

function JobDetails() {
  const { jobId } = useParams();          // <- route parameter
  const navigate = useNavigate();
  const { user } = useAuth();
  const { showToast } = useToast();
  const { jobs, loading } = useJobs();

  const [saved, setSaved] = useState(false);
  const [applied, setApplied] = useState(false);
  const [showApply, setShowApply] = useState(false);

  const isSeeker = user?.role === "seeker";
  const job = jobs.find((j) => j.id === jobId);

  useEffect(() => {
    if (isSeeker) {
      setSaved(getSavedIds(user.id).includes(jobId));
      setApplied(getApplications().some((a) => a.candidateId === user.id && a.jobId === jobId));
    }
  }, [user, isSeeker, jobId]);

  function handleSave() {
    if (!isSeeker) return showToast("Sign in as a Job Seeker to bookmark jobs", "error");
    setSaved(toggleSaved(user.id, jobId));
  }

  function handleApply() {
    if (!user) {
      showToast("Please sign in to apply", "error");
      return navigate("/signin");
    }
    if (!isSeeker) return showToast("Employer accounts cannot apply for jobs", "error");
    setShowApply(true);
  }

  if (loading) return <main className="seeker-main" style={{ padding: 40 }}><p>Loading job…</p></main>;

  if (!job) {
    return (
      <main style={{ maxWidth: 560, margin: "60px auto", padding: "0 20px", textAlign: "center" }}>
        <h1>Job not found</h1>
        <p style={{ margin: "12px 0 20px", color: "var(--color-text-muted)" }}>There is no job with the id “{jobId}”.</p>
        <Link to="/" className="btn-signup">Back to all jobs</Link>
      </main>
    );
  }

  return (
    <main style={{ maxWidth: 760, margin: "0 auto", padding: "32px 20px 60px" }}>
      <Link to="/" style={{ color: "var(--color-accent)", fontWeight: 600 }}>← Back to all jobs</Link>

      <div className="filters-card" style={{ marginTop: 16, padding: 32 }}>
        <h1 className="details-title">{job.title}</h1>
        <p className="details-company">{job.company} &middot; {job.location} &middot; {job.worktype}</p>

        <div className="details-tags">
          <span className={`tag ${tagClass(job.jobtype)}`}>{job.jobtype}</span>
          <span className="tag tag-salary">${job.salaryMin}k&ndash;${job.salaryMax}k / yr</span>
          <span className="tag" style={{ background: "var(--color-accent-soft)", color: "var(--color-accent)" }}>{job.category}</span>
        </div>

        <div className="details-section">
          <h4>About the role</h4>
          <p>{job.summary}</p>
        </div>

        <div className="details-section">
          <h4>Responsibilities</h4>
          <ul>
            {job.responsibilities.length > 0
              ? job.responsibilities.map((r) => <li key={r}>{r}</li>)
              : <li>Deliver high-quality work aligned with team goals</li>}
          </ul>
        </div>

        <div className="details-section">
          <h4>Qualifications</h4>
          <ul>
            {job.qualifications.length > 0
              ? job.qualifications.map((q) => <li key={q}>{q}</li>)
              : <li>Demonstrated background matching job requirements</li>}
          </ul>
        </div>

        <div className="details-actions">
          <button className={`btn-apply ${applied ? "applied" : ""}`} type="button" style={{ flex: 1 }} onClick={handleApply} disabled={applied}>
            {applied ? "Applied" : "Easy Apply"}
          </button>
          <button className={`save-btn ${saved ? "saved" : ""}`} type="button" aria-label="Save job" onClick={handleSave}>
            {saved ? "★" : "☆"}
          </button>
        </div>
      </div>

      {showApply && <ApplyModal job={job} onClose={() => setShowApply(false)} onApplied={() => setApplied(true)} />}
    </main>
  );
}

export default JobDetails;
