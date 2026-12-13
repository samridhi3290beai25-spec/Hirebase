// EASY APPLY POPUP - a controlled form that uses async/await with a Promise.
import { useState } from "react";
import Modal from "./Modal";
import FormField from "./FormField";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import { submitApplication } from "../services/api";

function ApplyModal({ job, onClose, onApplied }) {
  const { user } = useAuth();
  const { showToast } = useToast();

  // ONE state object holds every input of the form (controlled components)
  const [form, setForm] = useState({
    name: user?.name || "",
    email: user?.email || "",
    phone: user?.profile?.phone || "",
    experience: user?.profile?.experience || "3-5",
    resumeUrl: user?.profile?.resumeUrl || "",
    coverNote: "",
  });
  const [errors, setErrors] = useState({});
  const [sending, setSending] = useState(false);

  // One handler for all inputs: the input's `name` tells us which field changed
  function handleChange(e) {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });          // copy old values, change only one (spread operator)
    setErrors({ ...errors, [name]: "" });         // clear the error for that field
  }

  function validate() {
    const newErrors = {};
    if (!form.name.trim()) newErrors.name = "Full name is required.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) newErrors.email = "Enter a valid email.";
    if (!form.phone.trim()) newErrors.phone = "Phone number is required.";
    if (!form.resumeUrl.trim()) newErrors.resumeUrl = "Resume / portfolio link is required.";
    if (form.coverNote.trim().length < 10) newErrors.coverNote = "Write at least 10 characters.";
    return newErrors;
  }

  // async function: "await" waits for the Promise to finish
  async function handleSubmit(e) {
    e.preventDefault();                           // stop the page from reloading
    const newErrors = validate();
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    setSending(true);
    try {
      const application = await submitApplication(job, user, form);   // waits ~1 second
      showToast(`✓ Application sent to ${job.company}`);
      onApplied(application);
      onClose();
    } catch (err) {
      showToast(err.message, "error");            // the Promise was rejected
    } finally {
      setSending(false);
    }
  }

  return (
    <Modal onClose={onClose} maxWidth={580}>
      <h3 style={{ fontFamily: "var(--font-heading)", fontSize: 22, marginBottom: 4 }}>Easy Apply</h3>
      <p className="apply-subtext">
        Applying to <strong>{job.title}</strong> at <strong>{job.company}</strong>
      </p>

      <form onSubmit={handleSubmit} noValidate>
        <div className="form-grid-2">
          <FormField label="Full Name *" id="name" value={form.name} onChange={handleChange} error={errors.name} placeholder="Jordan Lee" />
          <FormField label="Email Address *" id="email" type="email" value={form.email} onChange={handleChange} error={errors.email} placeholder="jordan@email.com" />
        </div>
        <div className="form-grid-2">
          <FormField label="Phone Number *" id="phone" type="tel" value={form.phone} onChange={handleChange} error={errors.phone} placeholder="+1 (555) 234-5678" />
          <FormField label="Years of Experience" id="experience" as="select" value={form.experience} onChange={handleChange}>
            <option value="1-3">1-3 years</option>
            <option value="3-5">3-5 years</option>
            <option value="5-8">5-8 years</option>
            <option value="8+">8+ years</option>
          </FormField>
        </div>
        <FormField label="Resume / Portfolio Link *" id="resumeUrl" type="url" value={form.resumeUrl} onChange={handleChange} error={errors.resumeUrl} placeholder="https://linkedin.com/in/jordanlee" />
        <FormField label="Brief Candidate Pitch *" id="coverNote" as="textarea" rows={3} value={form.coverNote} onChange={handleChange} error={errors.coverNote} placeholder="Why are you a great fit for this role?" />

        <button type="submit" disabled={sending}>{sending ? "Sending..." : "Submit Application"}</button>
      </form>
    </Modal>
  );
}

export default ApplyModal;
