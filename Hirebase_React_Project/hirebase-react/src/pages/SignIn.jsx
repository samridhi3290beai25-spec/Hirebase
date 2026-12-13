// SIGN IN - a controlled form + captcha.
import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../styles/signin.css";
import FormField from "../components/FormField";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";

// Make a random 6-letter code
function makeCaptcha() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let code = "";
  for (let i = 0; i < 6; i++) code += chars[Math.floor(Math.random() * chars.length)];
  return code;
}

function SignIn() {
  const { login, demoLogin } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [form, setForm] = useState({ email: "", password: "", captcha: "" });
  const [errors, setErrors] = useState({});
  const [captchaCode, setCaptchaCode] = useState(makeCaptcha);   // pass the function = runs once
  const [message, setMessage] = useState("");
  const [showForgot, setShowForgot] = useState(false);
  const [forgotEmail, setForgotEmail] = useState("");
  const [showDemo, setShowDemo] = useState(false);

  // set the browser tab title for this page
  useEffect(() => {
    document.title = "Sign in - Hirebase";
  }, []);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
    setMessage("");
  }

  function handleSubmit(e) {
    e.preventDefault();
    const newErrors = {};
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) newErrors.email = "Enter a valid email address.";
    if (!form.password) newErrors.password = "Password is required.";
    if (form.captcha.trim().toUpperCase() !== captchaCode) newErrors.captcha = "Code does not match. Try again.";
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    const result = login(form.email, form.password);
    if (!result.success) {
      setMessage(result.error);
      setCaptchaCode(makeCaptcha());
      return;
    }
    showToast(`Welcome back, ${result.user.name}!`);
    navigate(result.user.role === "provider" ? "/post-job" : "/");
  }

  function handleDemo(role) {
    const u = demoLogin(role);
    showToast(`Signed in as ${u.name}`);
    navigate(role === "provider" ? "/post-job" : "/");
  }

  function handleForgot(e) {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(forgotEmail)) {
      showToast("Enter a valid email address", "error");
      return;
    }
    showToast("If this email exists, a reset link has been sent");
    setShowForgot(false);
    setForgotEmail("");
  }

  return (
    <main className="auth-main">
      <section className="auth-card">
        <h1>Welcome back</h1>
        <p className="auth-subtext">Sign in to manage your applications and saved jobs.</p>

        <div className="social-auth">
          <button type="button" className="btn-social" onClick={() => setShowDemo(true)}><span>G</span> Google</button>
          <button type="button" className="btn-social" onClick={() => setShowDemo(true)}><span>in</span> LinkedIn</button>
          <button type="button" className="btn-social" onClick={() => setShowDemo(true)}><span>🐙</span> GitHub</button>
        </div>

        <div className="auth-divider"><span>or sign in with email</span></div>

        <form onSubmit={handleSubmit} noValidate>
          <FormField label="Email address" id="email" type="email" value={form.email} onChange={handleChange} error={errors.email} placeholder="jordan@hirebase.com" />
          <FormField label="Password" id="password" type="password" value={form.password} onChange={handleChange} error={errors.password} placeholder="Enter your password" />

          <div className="field captcha-field">
            <label htmlFor="captcha">Security Verification</label>
            <div className="captcha-row">
              <span className="captcha-code" aria-hidden="true">{captchaCode}</span>
              <button type="button" aria-label="Get a new verification code" onClick={() => setCaptchaCode(makeCaptcha())}>&#8635;</button>
            </div>
            <input id="captcha" name="captcha" type="text" value={form.captcha} onChange={handleChange} className={errors.captcha ? "invalid" : ""} placeholder="Type the code shown above" />
            {errors.captcha && <div className="field-error-msg">⚠️ {errors.captcha}</div>}
          </div>

          {message && <p className="form-message error" role="alert">{message}</p>}

          <button type="submit">Sign in to Hirebase</button>
          <button type="button" className="link-button" onClick={() => setShowForgot(!showForgot)}>Forgot password?</button>
        </form>

        {showDemo && (
          <div className="field" style={{ marginTop: 16, padding: 14, border: "1px solid var(--color-border)", borderRadius: "var(--radius-sm)", background: "var(--color-bg)", fontSize: 13 }}>
            <div style={{ fontWeight: 700, color: "var(--color-accent)", marginBottom: 6 }}>Social login (demo)</div>
            <p style={{ color: "var(--color-text-muted)", marginBottom: 10 }}>
              Real Google / GitHub login needs a backend server. For this project, use a demo profile:
            </p>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              <button type="button" className="btn-social" style={{ flex: 1, padding: 8 }} onClick={() => handleDemo("seeker")}>Demo Candidate</button>
              <button type="button" className="btn-social" style={{ flex: 1, padding: 8 }} onClick={() => handleDemo("provider")}>Demo Recruiter</button>
              <button type="button" className="btn-social" style={{ padding: 8 }} onClick={() => setShowDemo(false)}>&times; Dismiss</button>
            </div>
          </div>
        )}

        {showForgot && (
          <form className="forgot-form" onSubmit={handleForgot} noValidate>
            <FormField label="Enter your account email" id="forgotEmail" type="email" value={forgotEmail} onChange={(e) => setForgotEmail(e.target.value)} placeholder="jordan@hirebase.com" />
            <button type="submit">Send password reset link</button>
          </form>
        )}

        <p className="auth-switch">New to Hirebase? <Link to="/signup">Create an account</Link></p>
        <p style={{ fontSize: 12, color: "var(--color-text-muted)", textAlign: "center", marginTop: 10 }}>
          Demo logins: jordan@hirebase.com (candidate) · sarah@cursive.com (recruiter) · password <b>Password123!</b>
        </p>
      </section>
    </main>
  );
}

export default SignIn;
