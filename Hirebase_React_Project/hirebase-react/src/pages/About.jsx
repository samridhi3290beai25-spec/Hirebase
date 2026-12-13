// ABOUT - a mostly static page. The values are an array rendered with .map()
import { Link } from "react-router-dom";
import "../styles/about.css";

const stats = [
  { num: "12,480+", label: "Active Openings" },
  { num: "500+", label: "Verified Employers" },
  { num: "24h", label: "Avg Response Time" },
];

const values = [
  { icon: "🔍", title: "Transparency First", text: "Clear salary benchmarks and verified job requirements on every listing." },
  { icon: "⚡", title: "Speed & Simplicity", text: "Easy Apply flows that take under 60 seconds with no endless forms." },
  { icon: "🎯", title: "Quality Matching", text: "Intelligent matching based on skill relevance and workplace fit." },
  { icon: "🤝", title: "Candidate Respect", text: "No spammy recruiters or sold candidate data — your privacy comes first." },
];

function About() {
  return (
    <main className="about-main">
      <section className="about-hero">
        <h1>Connecting Talent With Opportunity</h1>
        <p>Hirebase matches job seekers with roles that align with their skills, location preferences, and career goals — eliminating noise and ghost listings.</p>
      </section>

      <div className="about-stats">
        {stats.map((s) => (
          <div className="stat-box" key={s.label}>
            <div className="num">{s.num}</div>
            <div className="lbl">{s.label}</div>
          </div>
        ))}
      </div>

      <section className="about-content">
        <article>
          <h2>Our Mission</h2>
          <p>Job hunting shouldn't feel like a full-time job. Hirebase focuses on curated tech, design, marketing, and support listings, transparent salary ranges, and straightforward application flows that respect your time.</p>
        </article>

        <article>
          <h2>Core Values</h2>
          <div className="values-grid">
            {values.map((v) => (
              <div className="value-card" key={v.title}>
                <span className="value-icon">{v.icon}</span>
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </div>
            ))}
          </div>
        </article>

        <article>
          <h2>What We Offer</h2>
          <ul>
            <li>Curated listings across design, engineering, marketing, and customer support</li>
            <li>Direct candidate-to-company application tracking with real-time status updates</li>
            <li>Interactive salary estimator powered by real market data</li>
          </ul>
        </article>

        <article>
          <h2>Get in Touch</h2>
          <p>Have questions, feedback, or employer partnership ideas? Visit our <Link to="/contact">Contact us</Link> page and send our team a message.</p>
        </article>
      </section>
    </main>
  );
}

export default About;
