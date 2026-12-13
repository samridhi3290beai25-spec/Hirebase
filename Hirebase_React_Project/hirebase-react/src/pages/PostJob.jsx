// POST A JOB - protected page (only for Job Provider / recruiter accounts).
// A controlled form to publish a job + a dashboard showing the recruiter's jobs and applicants.
import { useState, useEffect } from "react";
import "../styles/postjob.css";
import FormField from "../components/FormField";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import { getJobs, addJob, getApplications, updateApplicationStatus } from "../services/storage";

const skillOptions = ["React", "TypeScript", "Node.js", "Python", "Figma", "AWS / Cloud", "Docker", "GraphQL"];
const statuses = ["Applied", "Under Review", "Shortlisted", "Interview Scheduled", "Rejected", "Accepted"];

function PostJob() {
  const { user } = useAuth();
  const { showToast } = useToast();

  const emptyForm = {
    title: "", category: "Engineering", jobtype: "Full-time", worktype: "Remote",
    location: "", salaryMin: "", salaryMax: "", experience: "mid",
    skills: ["React"], summary: "", company: user.company || "", website: user.website || "",
  };
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [myJobs, setMyJobs] = useState([]);
  const [apps, setApps] = useState([]);

  // load this recruiter's jobs + all applications
  function loadDashboard() {
    setMyJobs(getJobs().filter((j) => j.postedBy === user.id || (j.company === user.company && user.company)));
    setApps(getApplications());
  }
  useEffect(loadDashboard, [user]);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  }

  function toggleSkill(skill) {
    const has = form.skills.includes(skill);
    setForm({ ...form, skills: has ? form.skills.filter((s) => s !== skill) : [...form.skills, skill] });
  }

  function handleSubmit(e) {
    e.preventDefault();
    const newErrors = {};
    if (!form.title.trim()) newErrors.title = "Job title is required.";
    if (!form.location.trim()) newErrors.location = "Location is required.";
    if (!form.salaryMin) newErrors.salaryMin = "Required";
    if (!form.salaryMax) newErrors.salaryMax = "Required";
    if (form.salaryMin && form.salaryMax && Number(form.salaryMin) > Number(form.salaryMax)) newErrors.salaryMax = "Max must be higher than min.";
    if (form.summary.trim().length < 20) newErrors.summary = "Please write at least 20 characters.";
    if (!form.company.trim()) newErrors.company = "Company name is required.";
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    const job = addJob({ ...form, salaryMin: Number(form.salaryMin), salaryMax: Number(form.salaryMax) }, user);
    showToast(`✓ "${job.title}" is now live on the job board`);
    setForm(emptyForm);
    loadDashboard();
  }

  function handleStatus(appId, status) {
    setApps(updateApplicationStatus(appId, status));
    showToast("Application status updated");
  }

  return (
    <main className="post-main">
      <section className="post-hero">
        <h1>Post a Job &amp; Find Top Talent</h1>
        <p>Connect your open roles with over 12,000 active candidates across engineering, design, product, and growth.</p>
      </section>

      <div className="post-card" style={{ marginBottom: 28, padding: "24px 32px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 16 }}>
          <div>
            <h2 style={{ fontSize: 22, fontWeight: 800 }}>{user.company || "Your company"}</h2>
            <p style={{ color: "var(--color-text-muted)", fontSize: 14, marginTop: 4 }}>Recruiter: {user.name} &middot; {user.email}</p>
          </div>
          <div style={{ textAlign: "center", background: "var(--color-bg)", padding: "10px 18px", borderRadius: "var(--radius-md)", border: "1px solid var(--color-border)" }}>
            <div style={{ fontSize: 20, fontWeight: 800, color: "var(--color-accent)" }}>{myJobs.length}</div>
            <div style={{ fontSize: 12, color: "var(--color-text-muted)", fontWeight: 600 }}>Active Jobs</div>
          </div>
        </div>
      </div>

      <div className="post-card">
        <form onSubmit={handleSubmit} noValidate>
          <div className="section-title">1. Job Details</div>
          <FormField label="Job Title *" id="title" value={form.title} onChange={handleChange} error={errors.title} placeholder="e.g. Senior Frontend Engineer" />
          <div className="form-grid-2">
            <FormField label="Department *" id="category" as="select" value={form.category} onChange={handleChange}>
              <option value="Engineering">Engineering</option>
              <option value="Design">Design &amp; UX</option>
              <option value="Marketing">Marketing &amp; Growth</option>
              <option value="Support">Customer Support</option>
            </FormField>
            <FormField label="Employment Type *" id="jobtype" as="select" value={form.jobtype} onChange={handleChange}>
              <option value="Full-time">Full-time</option>
              <option value="Contract">Contract</option>
              <option value="Internship">Internship</option>
            </FormField>
          </div>
          <div className="form-grid-2">
            <FormField label="Work Location Type *" id="worktype" as="select" value={form.worktype} onChange={handleChange}>
              <option value="Remote">Remote</option>
              <option value="Hybrid">Hybrid</option>
              <option value="On-site">On-site</option>
            </FormField>
            <FormField label="City / Country *" id="location" value={form.location} onChange={handleChange} error={errors.location} placeholder="e.g. Bengaluru, IN" />
          </div>

          <div className="section-title">2. Compensation &amp; Experience</div>
          <div className="form-grid-2">
            <FormField label="Min Annual Salary ($k)" id="salaryMin" type="number" value={form.salaryMin} onChange={handleChange} error={errors.salaryMin} placeholder="90" />
            <FormField label="Max Annual Salary ($k)" id="salaryMax" type="number" value={form.salaryMax} onChange={handleChange} error={errors.salaryMax} placeholder="130" />
          </div>
          <FormField label="Required Experience Level" id="experience" as="select" value={form.experience} onChange={handleChange}>
            <option value="entry">Entry (0-2 yrs)</option>
            <option value="mid">Mid-level (3-5 yrs)</option>
            <option value="senior">Senior (5-8 yrs)</option>
          </FormField>

          <div className="section-title">3. Required Skills</div>
          <div className="skills-grid">
            {skillOptions.map((s) => (
              <label className="checkbox-item" key={s}>
                <input type="checkbox" checked={form.skills.includes(s)} onChange={() => toggleSkill(s)} /> {s}
              </label>
            ))}
          </div>

          <div className="section-title">4. Job Description</div>
          <FormField label="Role Overview & Key Responsibilities *" id="summary" as="textarea" rows={5} value={form.summary} onChange={handleChange} error={errors.summary} placeholder="Describe the role, the team and what you expect..." />

          <div className="section-title">5. Company Profile</div>
          <div className="form-grid-2">
            <FormField label="Company Name *" id="company" value={form.company} onChange={handleChange} error={errors.company} />
            <FormField label="Company Website" id="website" type="url" value={form.website} onChange={handleChange} placeholder="https://company.com" />
          </div>

          <button type="submit" className="post-btn">Publish Job Listing</button>
        </form>
      </div>

      {/* Dashboard */}
      <div className="post-card" style={{ marginTop: 36 }}>
        <div className="section-title" style={{ marginTop: 0, fontSize: 16 }}>Posted Jobs &amp; Candidate Applications</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          {myJobs.length === 0 && <p style={{ color: "var(--color-text-muted)" }}>You have not posted any jobs yet.</p>}

          {myJobs.map((job) => {
            const jobApps = apps.filter((a) => a.jobId === job.id);
            return (
              <div key={job.id} style={{ border: "1px solid var(--color-border)", borderRadius: "var(--radius-md)", padding: 18, background: "var(--color-bg)" }}>
                <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 8 }}>
                  <div>
                    <h3 style={{ fontSize: 16, fontWeight: 700 }}>{job.title}</h3>
                    <p style={{ fontSize: 13, color: "var(--color-text-muted)" }}>{job.jobtype} &middot; {job.worktype} &middot; ${job.salaryMin}k–${job.salaryMax}k</p>
                  </div>
                  <span style={{ fontSize: 12, fontWeight: 700, color: "var(--color-accent)" }}>{jobApps.length} applicant{jobApps.length === 1 ? "" : "s"}</span>
                </div>

                {jobApps.map((a) => (
                  <div key={a.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 8, marginTop: 12, paddingTop: 12, borderTop: "1px solid var(--color-border)", fontSize: 14 }}>
                    <div>
                      <strong>{a.candidateName}</strong> &middot; {a.candidateEmail}
                      <div style={{ fontSize: 12, color: "var(--color-text-muted)" }}>{a.experience} yrs experience</div>
                    </div>
                    <select value={a.status} onChange={(e) => handleStatus(a.id, e.target.value)} style={{ padding: "6px 10px", borderRadius: 8 }}>
                      {statuses.map((s) => <option key={s}>{s}</option>)}
                    </select>
                  </div>
                ))}
              </div>
            );
          })}
        </div>
      </div>
    </main>
  );
}

export default PostJob;
