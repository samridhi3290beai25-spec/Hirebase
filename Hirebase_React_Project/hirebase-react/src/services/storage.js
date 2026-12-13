// ============================================================
// storage.js  -  our "database". Everything is saved in the browser's
// localStorage as JSON (syllabus: Browser storage + JSON).
// Plain JavaScript functions - no React in this file.
// ============================================================
import seedJobs from "../data/jobs";
import seedUsers from "../data/users";
import seedApplications from "../data/applications";

const KEYS = {
  users: "hbr_users",
  jobs: "hbr_jobs",
  applications: "hbr_applications",
  saved: "hbr_saved",
  currentUser: "hbr_current_user",
};

// Read a value from localStorage (JSON.parse turns the text back into an object/array)
export function read(key, fallback) {
  try {
    const text = localStorage.getItem(key);
    return text === null ? fallback : JSON.parse(text);
  } catch {
    return fallback;
  }
}

// Write a value to localStorage (JSON.stringify turns an object/array into text)
export function write(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage full or blocked - ignore */
  }
}

// ---------- Users ----------
export const getUsers = () => read(KEYS.users, seedUsers);
export const getStoredUser = () => read(KEYS.currentUser, null);
export const storeCurrentUser = (user) => write(KEYS.currentUser, user);
export const clearCurrentUser = () => localStorage.removeItem(KEYS.currentUser);

export function registerUser({ name, email, password, role, company, website }) {
  const users = getUsers();
  if (users.some((u) => u.email.toLowerCase() === email.toLowerCase())) {
    return { success: false, error: "An account with this email already exists. Please sign in." };
  }
  const newUser = {
    id: `usr_${role}_${Date.now()}`,
    name,
    email: email.toLowerCase(),
    password,
    role,
    company: role === "provider" ? company : undefined,
    website: role === "provider" ? website : undefined,
    isVerified: false,
    profile: { title: role === "provider" ? "Hiring Manager" : "Candidate", phone: "", location: "", bio: "", experience: "1-3", expectedSalary: "", noticePeriod: "30days", resumeUrl: "", skills: [] },
  };
  write(KEYS.users, [...users, newUser]);
  return { success: true, user: newUser };
}

export function checkLogin(email, password) {
  const user = getUsers().find((u) => u.email.toLowerCase() === email.trim().toLowerCase());
  if (!user) return { success: false, error: "No account found with this email. Please sign up." };
  if (user.password !== password) return { success: false, error: "Incorrect password. Please try again." };
  return { success: true, user };
}

// ---------- Jobs ----------
export const getJobs = () => read(KEYS.jobs, seedJobs);

export function addJob(jobData, provider) {
  const newJob = {
    id: `j_${Date.now()}`,
    ...jobData,
    company: provider.company || jobData.company,
    postedBy: provider.id,
    postedDaysAgo: 0,
    match: 85,
    status: "Open",
    companySize: "mid",
    responsibilities: [],
    qualifications: [],
  };
  write(KEYS.jobs, [newJob, ...getJobs()]);
  return newJob;
}

// ---------- Applications ----------
export const getApplications = () => read(KEYS.applications, seedApplications);

export function addApplication(job, user, form) {
  const apps = getApplications();
  if (apps.some((a) => a.jobId === job.id && a.candidateId === user.id)) {
    return { success: false, error: "You have already applied for this position." };
  }
  const newApp = {
    id: `app_${Date.now()}`,
    jobId: job.id,
    jobTitle: job.title,
    company: job.company,
    candidateId: user.id,
    candidateName: form.name,
    candidateEmail: form.email,
    candidatePhone: form.phone,
    experience: form.experience,
    resumeUrl: form.resumeUrl,
    coverNote: form.coverNote,
    expectedSalary: form.expectedSalary || "",
    noticePeriod: form.noticePeriod || "30days",
    skills: form.skills || [],
    appliedAt: new Date().toISOString(),
    status: "Applied",
  };
  write(KEYS.applications, [newApp, ...apps]);
  return { success: true, application: newApp };
}

// ---------- Saved (bookmarked) jobs ----------
// Stored as a simple list of { candidateId, jobId }
const seedSaved = [{ candidateId: "usr_seeker_1", jobId: "j4" }];

export function getSavedIds(userId) {
  return read(KEYS.saved, seedSaved)
    .filter((s) => s.candidateId === userId)
    .map((s) => s.jobId);
}

export function toggleSaved(userId, jobId) {
  const all = read(KEYS.saved, seedSaved);
  const exists = all.some((s) => s.candidateId === userId && s.jobId === jobId);
  const next = exists
    ? all.filter((s) => !(s.candidateId === userId && s.jobId === jobId))
    : [...all, { candidateId: userId, jobId }];
  write(KEYS.saved, next);
  return !exists; // true = now saved
}

// Recruiter changes the status of an application (Applied -> Shortlisted ...)
export function updateApplicationStatus(applicationId, status) {
  const apps = getApplications().map((a) => (a.id === applicationId ? { ...a, status } : a));
  write(KEYS.applications, apps);
  return apps;
}
