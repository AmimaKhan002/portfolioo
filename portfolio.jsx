 "use client";

import { useState, useEffect, useRef } from "react";

const data = {
  name: "Amima Khan",
  title: "Data Engineer & CRM Developer",
  location: "Lahore, Punjab, Pakistan",
  email: "amimak265@gmail.com",
  phone: "03700822038",
  summary:
    "Data Engineer and CRM Developer with hands-on experience building ETL pipelines, workflow automations, and API integrations. Proficient in Apache Airflow, dbt, SQL, and Power BI for data engineering workloads alongside PHP, React/Next.js, and SuiteCRM for CRM and web development.",
  skills: [
    { cat: "Data Engineering", items: ["Apache Airflow", "dbt", "ETL / ELT Pipelines", "Data Warehousing", "PostgreSQL", "Amazon Redshift", "Power BI", "Data Quality & Testing"] },
    { cat: "CRM & Backend", items: ["SuiteCRM / SugarCRM", "PHP", "REST APIs", "MuleSoft", "Workflow Automation", "WhatsApp Business API"] },
    { cat: "Frontend", items: ["React", "Next.js", "TypeScript", "Backbone.js", "Tailwind CSS", "JavaScript"] },
    { cat: "AI Tools & Process", items: ["Cursor", "Claude", "Gemini", "Git / GitHub", "Postman", "Solution Design", "Integration Architecture", "Agile / Scrum"] },
  ],
  experience: [
    {
      role: "Associate Software Engineer (CRM Developer)",
      company: "Rolustech",
      location: "Lahore",
      period: "2025 – Present",
      bullets: [
        "Design and build ETL-style data transformation workflows in PHP, mapping CRM field data across modules and external systems with full error handling and logging.",
        "Develop and customize SuiteCRM/SugarCRM features in PHP to match client business processes and deliver production-ready enhancements.",
        "Implement REST API integrations including MuleSoft and WhatsApp Business API messaging workflows, designing data mapping and retry logic for reliability.",
        "Build and ship React and Next.js based internal portals to monitor CRM jobs, data sync health, and team operations in real time.",
        "Build dynamic CRM UI components and forms in Backbone.js to improve data quality and usability.",
      ],
    },
  ],
  projects: [
    {
      name: "AI-Assisted CRM Support Copilot",
      tech: ["Next.js", "React", "TypeScript", "Claude", "Gemini", "Cursor"],
      desc: "Built a standalone Next.js + React web app demonstrating AI-assisted CRM workflows: ticket summarization, suggested replies, and knowledge lookups. Used Claude and Gemini for response generation and prompt comparison, with Cursor-assisted development to speed up iteration and UI polishing.",
    },
    {
      name: "SuiteCRM Data Pipeline & Analytics",
      tech: ["Apache Airflow", "dbt", "PostgreSQL", "Power BI", "Python"],
      desc: "End-to-end ETL pipeline extracting live data from SuiteCRM via V8 REST API with scheduled Airflow DAGs. Built dbt models with staging, intermediate, and mart layers on PostgreSQL. Power BI dashboards surfacing job completion rates, technician performance, and IAQ deltas across 10,000+ records. Reduced downstream reporting errors by 40% via dbt data quality tests.",
    },
    {
      name: "Committed Industrial",
      tech: ["SuiteCRM", "PHP", "REST APIs", "Workflow Automation"],
      desc: "Customised SuiteCRM for an industrial real estate platform, building custom modules to centralise project data across the full development lifecycle — sourcing, diligence, entitlements, construction, leasing, and disposition. Integrated REST APIs to sync deal data in real-time.",
    },
    {
      name: "Credaris",
      tech: ["SugarCRM", "PHP", "WhatsApp Business API", "Workflow Automation"],
      desc: "Integrated WhatsApp Business API into SugarCRM for a Swiss consumer lending platform, enabling automated loan status notifications and two-way borrower communication. Built event-driven workflow automations covering the full loan lifecycle.",
    },
    {
      name: "Vita Pro Clean",
      tech: ["SuiteCRM", "PHP", "Backbone.js", "REST APIs"],
      desc: "Full SuiteCRM customisation for a field service company. Built custom V8 REST API layer for mobile sync, inline photo evidence viewer with Backbone.js, and workflow hooks for automated quote generation and lifecycle management.",
    },
    {
      name: "Redshift Schema Discovery Pipeline",
      tech: ["Python", "Amazon Redshift", "dbt", "Power BI"],
      desc: "Built Python tooling to auto-discover Redshift schemas and produce machine-readable metadata — ERD/EDA JSON and star-schema CSVs. Multi-threaded profiling with configurable workers significantly cut profiling time on large schemas.",
    },
    {
      name: "Scaleup — Influencer Coaching Platform",
      tech: ["SuiteCRM", "PHP", "WhatsApp Business API", "Backbone.js"],
      desc: "Full SuiteCRM customisation for a coaching company onboarding influencers. Automated the influencer onboarding journey with trigger-based emails, drip sequences, and WhatsApp notifications, reducing manual outreach effort by ~60%.",
    },
  ],
  education: [
    {
      degree: "BS Computer Science",
      school: "Punjab University College of Information Technology (PUCIT)",
      period: "2021 – 2025",
      detail: "CGPA: 3.47 / 4.0",
    },
    {
      degree: "FSc Pre-Engineering",
      school: "Kinnaird College for Women University",
      period: "Mar 2019 – Oct 2021",
      detail: "Result: 99%",
    },
  ],
  volunteer: [
    { role: "Senior Vice President, Sports Society", detail: "Coordinated planning and execution for student sports events, aligning schedules, logistics, and volunteers." },
    { role: "Photography Lead, GDSC-PU", detail: "Captured and edited event content for community updates and promotion across channels." },
    { role: "Marketing Lead, Ibn-e-Akram (Non-Profit)", detail: "Created outreach materials and coordinated campaign updates to support awareness and fundraising." },
  ],
};

const NAV = ["About", "Skills", "Experience", "Projects", "Education", "Volunteer"];

function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
}

function FadeIn({ children, delay = 0, className = "" }) {
  const [ref, visible] = useInView();
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(28px)",
        transition: `opacity 0.65s ease ${delay}s, transform 0.65s ease ${delay}s`,
      }}
    >
      {children}
    </div>
  );
}

function Tag({ children }) {
  return (
    <span style={{
      display: "inline-block",
      padding: "3px 10px",
      borderRadius: 4,
      fontSize: 12,
      fontFamily: "'DM Mono', monospace",
      background: "rgba(251,199,82,0.13)",
      color: "#c8860a",
      border: "1px solid rgba(251,199,82,0.3)",
      letterSpacing: "0.02em",
    }}>
      {children}
    </span>
  );
}

export default function Portfolio() {
  const [active, setActive] = useState("About");
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id.toLowerCase());
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    setActive(id);
    setMenuOpen(false);
  };

  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif", background: "#0d0d0d", color: "#e8e4dc", minHeight: "100vh" }}>
      {/* Navbar */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        background: scrolled ? "rgba(13,13,13,0.92)" : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        borderBottom: scrolled ? "1px solid #1e1e1e" : "none",
        transition: "all 0.3s",
        padding: "0 clamp(20px, 5vw, 80px)",
      }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", height: 64 }}>
          <span style={{ fontFamily: "'DM Mono', monospace", fontSize: 14, color: "#fbc752", letterSpacing: "0.1em" }}>AK</span>
          {/* Desktop nav */}
          <div style={{ display: "flex", gap: 32 }} className="desktop-nav">
            {NAV.map(n => (
              <button key={n} className={`nav-link ${active === n ? "active" : ""}`} onClick={() => scrollTo(n)}>{n}</button>
            ))}
          </div>
          {/* Hamburger (mobile) */}
          <button
            onClick={() => setMenuOpen(o => !o)}
            style={{ background: "none", border: "none", cursor: "pointer", display: "none", flexDirection: "column", gap: 5, padding: 8 }}
            className="hamburger"
          >
            {[0,1,2].map(i => <span key={i} style={{ display: "block", width: 22, height: 2, background: "#e8e4dc", borderRadius: 1 }} />)}
          </button>
        </div>
        {/* Mobile menu */}
        {menuOpen && (
          <div style={{ background: "#0d0d0d", borderTop: "1px solid #1e1e1e", padding: "16px clamp(20px, 5vw, 80px)" }}>
            {NAV.map(n => (
              <button key={n} className={`nav-link ${active === n ? "active" : ""}`}
                style={{ display: "block", padding: "10px 0" }}
                onClick={() => scrollTo(n)}>{n}</button>
            ))}
          </div>
        )}
      </nav>

      {/* Hero */}
      <section id="about" style={{ minHeight: "100vh", display: "flex", alignItems: "center", padding: "100px clamp(20px, 5vw, 80px) 80px", position: "relative", overflow: "hidden" }}>
        {/* Background texture */}
        <div style={{
          position: "absolute", inset: 0, pointerEvents: "none",
          background: "radial-gradient(ellipse 80% 60% at 70% 40%, rgba(251,199,82,0.04) 0%, transparent 70%)",
        }} />
        <div style={{
          position: "absolute", top: "15%", right: "8%", width: 320, height: 320,
          borderRadius: "50%", border: "1px solid rgba(251,199,82,0.07)", pointerEvents: "none",
        }} />
        <div style={{
          position: "absolute", top: "20%", right: "5%", width: 200, height: 200,
          borderRadius: "50%", border: "1px solid rgba(251,199,82,0.1)", pointerEvents: "none",
        }} />

        <div style={{ maxWidth: 1200, margin: "0 auto", width: "100%", position: "relative" }}>
          <div style={{ marginBottom: 20 }}>
            <span style={{ fontFamily: "'DM Mono', monospace", fontSize: 13, color: "#fbc752", letterSpacing: "0.15em" }}>
              — DATA ENGINEER & CRM DEVELOPER
            </span>
          </div>
          <h1 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "clamp(3rem, 9vw, 7rem)",
            fontWeight: 700,
            lineHeight: 1.0,
            color: "#f0ebe0",
            marginBottom: 32,
            letterSpacing: "-0.02em",
          }}>
            Amima<br />
            <span style={{ fontStyle: "italic", color: "#fbc752" }}>Khan</span>
          </h1>
          <p style={{ fontSize: "clamp(15px, 2.5vw, 18px)", color: "#888", maxWidth: 560, lineHeight: 1.8, marginBottom: 40 }}>
            {data.summary}
          </p>
          <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
            <a href={`mailto:${data.email}`} style={{
              display: "inline-flex", alignItems: "center", gap: 8,
              padding: "12px 28px", background: "#fbc752", color: "#0d0d0d",
              borderRadius: 6, fontWeight: 600, fontSize: 14,
              transition: "opacity 0.2s",
              fontFamily: "'DM Sans', sans-serif",
            }}
              onMouseEnter={e => e.currentTarget.style.opacity = 0.85}
              onMouseLeave={e => e.currentTarget.style.opacity = 1}
            >
              Get in touch
            </a>
            <button onClick={() => scrollTo("Projects")} style={{
              display: "inline-flex", alignItems: "center", gap: 8,
              padding: "12px 28px", background: "transparent", color: "#e8e4dc",
              borderRadius: 6, fontWeight: 500, fontSize: 14, cursor: "pointer",
              border: "1px solid #333", transition: "border-color 0.2s",
              fontFamily: "'DM Sans', sans-serif",
            }}
              onMouseEnter={e => e.currentTarget.style.borderColor = "#fbc752"}
              onMouseLeave={e => e.currentTarget.style.borderColor = "#333"}
            >
              View projects
            </button>
          </div>
          <div style={{ display: "flex", gap: 24, marginTop: 56, flexWrap: "wrap" }}>
            {[["Lahore, PK", "📍"], [data.email, "✉"], [data.phone, "📞"]].map(([val, icon]) => (
              <span key={val} style={{ fontFamily: "'DM Mono', monospace", fontSize: 12, color: "#555", letterSpacing: "0.05em" }}>
                <span style={{ fontSize: 11 }}>{icon}</span> {val}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" style={{ padding: "100px clamp(20px, 5vw, 80px)", background: "#0a0a0a" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <FadeIn>
            <p style={{ fontFamily: "'DM Mono', monospace", fontSize: 12, color: "#fbc752", letterSpacing: "0.15em", marginBottom: 16 }}>02 — SKILLS</p>
            <h2 className="section-title" style={{ marginBottom: 16 }}>Area of Expertise</h2>
            <div className="gold-line" />
          </FadeIn>
          <div className="skills-grid" style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 40 }}>
            {data.skills.map((cat, i) => (
              <FadeIn key={cat.cat} delay={i * 0.1}>
                <div>
                  <p style={{ fontFamily: "'DM Mono', monospace", fontSize: 12, color: "#fbc752", letterSpacing: "0.12em", marginBottom: 16 }}>
                    {cat.cat.toUpperCase()}
                  </p>
                  <div>
                    {cat.items.map(s => <span key={s} className="skill-pill">{s}</span>)}
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Experience */}
      <section id="experience" style={{ padding: "100px clamp(20px, 5vw, 80px)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <FadeIn>
            <p style={{ fontFamily: "'DM Mono', monospace", fontSize: 12, color: "#fbc752", letterSpacing: "0.15em", marginBottom: 16 }}>03 — EXPERIENCE</p>
            <h2 className="section-title" style={{ marginBottom: 16 }}>Work Experience</h2>
            <div className="gold-line" />
          </FadeIn>
          {data.experience.map((exp, i) => (
            <FadeIn key={i} delay={0.1}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 3fr", gap: 48 }}>
                <div>
                  <p style={{ fontFamily: "'DM Mono', monospace", fontSize: 12, color: "#555", marginBottom: 8 }}>{exp.period}</p>
                  <p style={{ fontSize: 15, fontWeight: 600, color: "#fbc752" }}>{exp.company}</p>
                  <p style={{ fontSize: 13, color: "#666", marginTop: 4 }}>{exp.location}</p>
                </div>
                <div>
                  <h3 style={{ fontSize: 20, fontWeight: 600, color: "#f0ebe0", marginBottom: 20, lineHeight: 1.3 }}>{exp.role}</h3>
                  <div style={{ borderLeft: "1px solid #1e1e1e", paddingLeft: 24, position: "relative" }}>
                    {exp.bullets.map((b, j) => (
                      <div key={j} style={{ position: "relative", marginBottom: 16 }}>
                        <div className="timeline-dot" />
                        <p style={{ fontSize: 15, color: "#999", lineHeight: 1.7, paddingLeft: 16 }}>{b}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section id="projects" style={{ padding: "100px clamp(20px, 5vw, 80px)", background: "#0a0a0a" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <FadeIn>
            <p style={{ fontFamily: "'DM Mono', monospace", fontSize: 12, color: "#fbc752", letterSpacing: "0.15em", marginBottom: 16 }}>04 — PROJECTS</p>
            <h2 className="section-title" style={{ marginBottom: 16 }}>Featured Work</h2>
            <div className="gold-line" />
          </FadeIn>
          <div className="projects-grid" style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 20 }}>
            {data.projects.map((p, i) => (
              <FadeIn key={p.name} delay={i * 0.08}>
                <div className="project-card">
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 }}>
                    <span style={{ fontFamily: "'DM Mono', monospace", fontSize: 11, color: "#444", letterSpacing: "0.1em" }}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span style={{ fontSize: 16, color: "#333" }}>↗</span>
                  </div>
                  <h3 style={{ fontSize: 17, fontWeight: 600, color: "#f0ebe0", marginBottom: 12, lineHeight: 1.3 }}>{p.name}</h3>
                  <p style={{ fontSize: 14, color: "#777", lineHeight: 1.75, marginBottom: 20 }}>{p.desc}</p>
                  <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                    {p.tech.map(t => <Tag key={t}>{t}</Tag>)}
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Education */}
      <section id="education" style={{ padding: "100px clamp(20px, 5vw, 80px)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <FadeIn>
            <p style={{ fontFamily: "'DM Mono', monospace", fontSize: 12, color: "#fbc752", letterSpacing: "0.15em", marginBottom: 16 }}>05 — EDUCATION</p>
            <h2 className="section-title" style={{ marginBottom: 16 }}>Education</h2>
            <div className="gold-line" />
          </FadeIn>
          <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>
            {data.education.map((e, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <div style={{
                  display: "grid", gridTemplateColumns: "160px 1fr", gap: 40,
                  padding: "32px 0", borderBottom: "1px solid #1a1a1a"
                }}>
                  <div>
                    <p style={{ fontFamily: "'DM Mono', monospace", fontSize: 12, color: "#555" }}>{e.period}</p>
                  </div>
                  <div>
                    <h3 style={{ fontSize: 20, fontWeight: 600, color: "#f0ebe0", marginBottom: 8 }}>{e.degree}</h3>
                    <p style={{ fontSize: 15, color: "#888", marginBottom: 6 }}>{e.school}</p>
                    <span style={{
                      display: "inline-block", padding: "4px 12px",
                      background: "rgba(251,199,82,0.1)", color: "#fbc752",
                      borderRadius: 4, fontSize: 13, fontFamily: "'DM Mono', monospace"
                    }}>{e.detail}</span>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Volunteer */}
      <section id="volunteer" style={{ padding: "100px clamp(20px, 5vw, 80px)", background: "#0a0a0a" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <FadeIn>
            <p style={{ fontFamily: "'DM Mono', monospace", fontSize: 12, color: "#fbc752", letterSpacing: "0.15em", marginBottom: 16 }}>06 — VOLUNTEER</p>
            <h2 className="section-title" style={{ marginBottom: 16 }}>Volunteer & Leadership</h2>
            <div className="gold-line" />
          </FadeIn>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 20 }}>
            {data.volunteer.map((v, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <div style={{
                  padding: "28px", background: "#111",
                  borderRadius: 12, border: "1px solid #1e1e1e",
                  borderLeft: "3px solid #fbc752",
                }}>
                  <h3 style={{ fontSize: 16, fontWeight: 600, color: "#f0ebe0", marginBottom: 12 }}>{v.role}</h3>
                  <p style={{ fontSize: 14, color: "#777", lineHeight: 1.7 }}>{v.detail}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Footer / Contact */}
      <section style={{ padding: "80px clamp(20px, 5vw, 80px)", borderTop: "1px solid #1a1a1a" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 24 }}>
          <div>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.6rem, 4vw, 2.5rem)", fontWeight: 700, color: "#f0ebe0", marginBottom: 8 }}>
              Let's work together.
            </h2>
            <p style={{ color: "#666", fontSize: 15 }}>Open to new opportunities and collaborations.</p>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <a href={`mailto:${data.email}`} style={{
              padding: "14px 32px", background: "#fbc752", color: "#0d0d0d",
              borderRadius: 6, fontWeight: 600, fontSize: 15, display: "inline-block",
              transition: "opacity 0.2s",
            }}
              onMouseEnter={e => e.currentTarget.style.opacity = 0.85}
              onMouseLeave={e => e.currentTarget.style.opacity = 1}
            >
              {data.email}
            </a>
            <p style={{ fontFamily: "'DM Mono', monospace", fontSize: 12, color: "#555", textAlign: "center" }}>{data.phone}</p>
          </div>
        </div>
        <div style={{ maxWidth: 1200, margin: "40px auto 0", paddingTop: 32, borderTop: "1px solid #141414", display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 16 }}>
          <span style={{ fontFamily: "'DM Mono', monospace", fontSize: 12, color: "#444" }}>© 2025 Amima Khan</span>
          <span style={{ fontFamily: "'DM Mono', monospace", fontSize: 12, color: "#444" }}>Lahore, Punjab, Pakistan</span>
        </div>
      </section>
    </div>
  );
}
