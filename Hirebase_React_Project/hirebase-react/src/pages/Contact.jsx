// CONTACT - controlled form with validation (state for values, errors and the success message).
import { useState } from "react";
import "../styles/contact.css";
import FormField from "../components/FormField";

const infoCards = [
  { icon: "✉️", title: "Email Us", text: "support@hirebase.com" },
  { icon: "🏢", title: "Headquarters", text: "Bengaluru Tech Hub, Karnataka, IN" },
  { icon: "⏱️", title: "Response Time", text: "Average response within 2-4 hours on business days." },
];

const emptyForm = { name: "", email: "", dept: "candidate", message: "" };

function Contact() {
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ text: "", type: "" });

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  }

  function handleSubmit(e) {
    e.preventDefault();
    const newErrors = {};
    if (!form.name.trim()) newErrors.name = "Your name is required.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) newErrors.email = "Valid email address is required.";
    if (form.message.trim().length < 10) newErrors.message = "Please enter a message (min 10 chars).";
    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      setStatus({ text: "Please fix the fields highlighted in red.", type: "error" });
      return;
    }
    setStatus({ text: "✓ Message sent successfully! Our team will get back to you within 24 hours.", type: "success" });
    setForm(emptyForm); // clear the form
  }

  return (
    <main className="contact-main">
      <section className="contact-intro">
        <h1>We'd Love to Hear From You</h1>
        <p>Have questions, feedback, or partnership inquiries? Send us a message and our team will respond within 24 hours.</p>
      </section>

      <div className="contact-grid-wrap">
        <div className="contact-info-cards">
          {infoCards.map((c) => (
            <div className="info-card" key={c.title}>
              <div className="info-icon">{c.icon}</div>
              <div className="info-text">
                <h3>{c.title}</h3>
                <p>{c.text}</p>
              </div>
            </div>
          ))}
        </div>

        <section className="contact-card">
          <form onSubmit={handleSubmit} noValidate>
            <FormField label="Your Full Name" id="name" value={form.name} onChange={handleChange} error={errors.name} placeholder="Jordan Lee" />
            <FormField label="Email Address" id="email" type="email" value={form.email} onChange={handleChange} error={errors.email} placeholder="you@email.com" />
            <FormField label="Topic / Department" id="dept" as="select" value={form.dept} onChange={handleChange}>
              <option value="candidate">Candidate Support &amp; Job Search</option>
              <option value="employer">Employer Hiring &amp; Postings</option>
              <option value="bug">Report a Bug / Platform Feedback</option>
              <option value="partnership">Partnership &amp; Media</option>
            </FormField>
            <FormField label="Your Message" id="message" as="textarea" rows={5} value={form.message} onChange={handleChange} error={errors.message} placeholder="Tell us how we can help..." />

            {status.text && <p className={`form-message ${status.type}`} role="alert">{status.text}</p>}

            <button type="submit">Send Message</button>
          </form>
        </section>
      </div>
    </main>
  );
}

export default Contact;
