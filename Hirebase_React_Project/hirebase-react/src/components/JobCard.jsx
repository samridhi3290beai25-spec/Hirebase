// JOB CARD - one job in the list.
// PROPS (data passed from the parent): job, saved, applied, onSave, onApply
import { Link } from "react-router-dom";

function tagClass(jobtype) {
  if (jobtype === "Full-time") return "tag-fulltime";
  if (jobtype === "Internship") return "tag-internship";
  return "tag-contract";
}

function JobCard({ job, saved, applied, onSave, onApply }) {
  const skillsText = job.skills && job.skills.length ? job.skills.join(" · ") : "General Requirements";

  return (
    <article className="job-card">
      <div className="job-card-top">
        <div>
          <h3>{job.title}</h3>
          <p className="job-meta">{job.company} &middot; {job.location || "Remote"}</p>
        </div>
        <button
          className={`save-btn ${saved ? "saved" : ""}`}
          type="button"
          aria-label={saved ? "Unsave job" : "Save job"}
          onClick={() => onSave(job.id)}
        >
          {saved ? "★" : "☆"}
        </button>
      </div>

      <div className="job-tags">
        <span className={`tag ${tagClass(job.jobtype)}`}>{job.jobtype}</span>
        <span className="tag tag-salary">${job.salaryMin}k&ndash;${job.salaryMax}k</span>
      </div>

      <p className="job-skills">{skillsText}</p>

      <div className="job-card-actions">
        {/* This link goes to the dynamic route /jobs/:jobId */}
        <Link to={`/jobs/${job.id}`} className="btn-details">View details</Link>
        <button className={`btn-apply ${applied ? "applied" : ""}`} type="button" onClick={() => onApply(job)}>
          {applied ? "Applied" : "Easy Apply"}
        </button>
      </div>
    </article>
  );
}

export { tagClass };
export default JobCard;
