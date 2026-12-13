// SIGN UP - controlled form with validation and conditional fields
// (company fields appear only when "Job Provider" is selected).
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../styles/signup.css";
import FormField from "../components/FormField";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";

// Gives the password a score from 0 to 4
function passwordScore(pw) {
  let score = 0;
  if (pw.length >= 8) score++;
  if (/[A-Z]/.test(pw) && /[a-z]/.test(pw)) score++;
  if (/\d/.test(pw)) score++;
  if (/[^A-Za-z0-9]/.test(pw)) score++;
  return score;
}
const strengthLabels = ["Too weak", "Weak", "Okay", "Good", "Strong"];

function SignUp() {
  const { register } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    role: "seeker", name: "", company: "", website: "", email: "", password: "", confirm: "",
  });
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
    setMessage("");
  }

  function validate() {
    const e = {};
    if (!form.name.trim()) e.name = "Full name is required.";
    if (form.role === "provider" && !form.company.trim()) e.company = "Company name is required.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Enter a valid email address.";
    if (form.password.length < 8) e.password = "Password must be at least 8 characters.";
    if (form.confirm !== form.password) e.confirm = "Passwords do not match.";
    return e;
  }

  function handleSubmit(e) {
    e.preventDefault();
    const newErrors = validate();
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    const result = register({
      name: form.name.trim(), email: form.email.trim(), password: form.password,
      role: form.role, company: form.company.trim(), website: form.website.trim(),
    });
    if (!result.success) {
      setMessage(result.error);
      return;
    }
    showToast("Account created! Welcome to Hirebase 🎉");
    navigate(form.role === "provider" ? "/post-job" : "/");
  }

  const score = passwordScore(form.password);
  const isProvider = form.role === "provider";

  return (
    <main className="auth-main">
      <section className="auth-card">
        <h1>Create your account</h1>
        <p className="auth-subtext">Join thousands of tech professionals finding their next role.</p>

        <form onSubmit={handleSubmit} noValidate>
          <FormField label="I want to register as" id="role" as="select" value={form.role} onChange={handleChange}>
            <option value="seeker">Job Seeker (Looking for jobs or internships)</option>
            <option value="provider">Job Provider / Recruiter (Posting jobs &amp; hiring)</option>
          </FormField>

          <FormField label="Full name" id="name" value={form.name} onChange={handleChange} error={errors.name} placeholder="Jordan Lee" />

          {/* conditional rendering */}
          {isProvider && (
            <>
              <FormField label="Company Name *" id="company" value={form.company} onChange={handleChange} error={errors.company} placeholder="e.g. Cursive Labs" />
              <FormField label="Company Website" id="website" type="url" value={form.website} onChange={handleChange} placeholder="https://company.com" />
            </>
          )}

          <FormField label="Email address" id="email" type="email" value={form.email} onChange={handleChange} error={errors.email} placeholder="jordan@email.com" />
          <FormField label="Password" id="password" type="password" value={form.password} onChange={handleChange} error={errors.password} placeholder="At least 8 characters" />

          {form.password && (
            <p style={{ fontSize: 12, marginTop: -8, marginBottom: 12, color: score >= 3 ? "var(--color-success)" : "var(--color-text-muted)" }}>
              Password strength: <b>{strengthLabels[score]}</b>
            </p>
          )}

          <FormField label="Confirm password" id="confirm" type="password" value={form.confirm} onChange={handleChange} error={errors.confirm} placeholder="Re-enter your password" />

          {message && <p className="form-message error" role="alert">{message}</p>}

          <button type="submit">{isProvider ? "Create Recruiter Account" : "Create Candidate Account"}</button>
        </form>

        <p className="auth-switch">Already have an account? <Link to="/signin">Sign in</Link></p>
      </section>
    </main>
  );
}

export default SignUp;
