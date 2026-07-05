import { useState } from "react";
import {
  Github,
  Linkedin,
  Mail,
  ExternalLink,
  ArrowUpRight,
  GraduationCap,
} from "lucide-react";

/* ================================================================== */
/*  EDIT THIS SECTION — replace every value below with your own info. */
/*  The layout below never needs to change; just fill in these       */
/*  objects and the page updates.                                    */
/* ================================================================== */

const PROFILE = {
  name: "Eric KAYIHURA",
  title: "Frontend Developer",
  subtitle: "Software Engineering Student",
  bio: "Frontend developer and Software Engineering student, focused on building clean, responsive interfaces with React and Tailwind CSS. I also have foundational experience with Python, PHP, MySQL, and C from my coursework. Currently looking for an internship or junior frontend role where I can keep growing on a real team.",
  location: "Kigali, Rwanda",
  resumeUrl: "https://drive.google.com/file/d/10K6LTCq_NJ6qUGUQngu6zsR4oUQsocQV/view?usp=sharing", // TODO: link to your resume PDF
};

const SOCIAL = {
  email: "erickayihura900@gmail.com",
  github: "https://github.com/Kayihura-eric",
  linkedin: "https://www.linkedin.com/in/kayihura-eric-4a7a74402/",
};

const EDUCATION = {
  school: "Adventist university of central Africa",
  degree: "B.Sc. in Software Engineering",
  period: "2025 – 2028",
};

// Add 1–2 projects. Leave demoUrl empty ("") if you don't have a live link.
const PROJECTS = [
  {
    title: "Recipe Generator",
    description:
      "A recipe generator where users enter the ingredients they have on hand, and the app calls a recipe API to suggest matching recipes — helping people cook with what's already in their kitchen instead of buying more.",
    role: "Solo project —  built the UI and integrated the API..",
    tags: ["React", "Tailwind CSS","Rest API", "JavaScript"],
    codeUrl: "https://github.com/Kayihura-eric/Chef-Brian",
    demoUrl: "", // e.g. "https://project-one.vercel.app"
  },
  {
    title: "Quiz App",
    description:
      "A multiple-choice quiz app where users pick an answer for each question. Wrong answers are highlighted in red and the correct answer is revealed immediately, and after the final question the app calculates and displays the user's overall grade.",
    role: "solo project — built the UI with javascript",
    tags: ["Html/css", "Javascript"],
    codeUrl: "https://github.com/Kayihura-eric/simple-Quiz-app",
    demoUrl: "",
  },
];

const SKILLS = [
  "HTML/CSS",
  "JavaScript",
  "TypeScript",
  "React",
  "Tailwind CSS",
  "Git",
];
// Skills you have some experience with, but aren't your main focus right now
const SKILLS_SECONDARY = ["Python", "PHP", "MySQL", "C"];

// Add your certifications, awards, or hackathon results here.
const CERTIFICATIONS = [
  {
    name: "Web Development",
    issuer: "Solo Learn",
    year: "2025",
  },
  {
    name: "Basic Python",
    issuer: "Uniathena",
    year: "2025",
  },
  {
    name: "Robotics & Artificial intelligence",
    issuer: "Maker space",
    year: "2024"
  }
];

/* ================================================================== */
/*  Design tokens — change these to adjust the whole color scheme.    */
/* ================================================================== */

const C = {
  bg: "#FFFFFF",
  section: "#F7F8FA",
  ink: "#1B1F24",
  muted: "#5B6169",
  accent: "#2657A6",
  accentSoft: "#EAF0FA",
  line: "#E4E7EB",
};

const fonts = `
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');
  * { font-family: 'Inter', sans-serif; }
`;

/* ================================================================== */
/*  Layout — this part shouldn't need to change.                      */
/* ================================================================== */

export default function Portfolio() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error

  const scrollTo = (id) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    try {
      // TODO: replace with your own Formspree endpoint.
      // 1. Go to https://formspree.io, sign up, and create a new form.
      // 2. Copy the endpoint it gives you (looks like https://formspree.io/f/xxxxabcd).
      // 3. Paste it below in place of FORMSPREE_ENDPOINT.
      const FORMSPREE_ENDPOINT = "https://formspree.io/f/xnjkwvpl";

      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(e.target),
      });

      if (res.ok) {
        setStatus("sent");
        setForm({ name: "", email: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <div style={{ background: C.bg, color: C.ink }}>
      <style>{fonts}</style>

      {/* Nav */}
      <header
        className="sticky top-0 z-20 flex items-center justify-between px-6 md:px-12 py-4"
        style={{ background: C.bg, borderBottom: `1px solid ${C.line}` }}
      >
        <span className="font-semibold" style={{ fontSize: "1.05rem" }}>
          {PROFILE.name}
        </span>
        <nav className="hidden sm:flex gap-6 text-sm" style={{ color: C.muted }}>
          <button onClick={() => scrollTo("projects")}>Projects</button>
          <button onClick={() => scrollTo("skills")}>Skills</button>
          <button onClick={() => scrollTo("certifications")}>Achievements</button>
          <button onClick={() => scrollTo("education")}>Education</button>
          <button onClick={() => scrollTo("contact")}>Contact</button>
        </nav>
        <a
          href={PROFILE.resumeUrl}
          className="text-sm px-4 py-2 rounded-md font-medium"
          style={{ background: C.ink, color: "#fff" }}
        >
          Resume
        </a>
      </header>

      {/* Hero */}
      <section className="px-6 md:px-12 py-16 md:py-24 max-w-3xl">
        <p className="text-sm font-medium" style={{ color: C.accent }}>
          {PROFILE.title} · {PROFILE.subtitle}
        </p>
        <h1
          className="font-bold mt-3"
          style={{ fontSize: "clamp(2rem, 5vw, 3rem)", lineHeight: 1.15 }}
        >
          {PROFILE.name}
        </h1>
        <p className="mt-5 max-w-xl" style={{ color: C.muted, lineHeight: 1.7 }}>
          {PROFILE.bio}
        </p>
        <div className="flex flex-wrap gap-3 mt-8">
          <button
            onClick={() => scrollTo("projects")}
            className="text-sm font-medium px-5 py-2.5 rounded-md flex items-center gap-2"
            style={{ background: C.ink, color: "#fff" }}
          >
            View projects <ArrowUpRight size={15} />
          </button>
          <a
            href={`mailto:${SOCIAL.email}`}
            className="text-sm font-medium px-5 py-2.5 rounded-md"
            style={{ border: `1px solid ${C.line}`, color: C.ink }}
          >
            Get in touch
          </a>
        </div>
        <div className="flex gap-4 mt-8">
          <a href={SOCIAL.github} aria-label="GitHub" style={{ color: C.muted }}>
            <Github size={19} />
          </a>
          <a href={SOCIAL.linkedin} aria-label="LinkedIn" style={{ color: C.muted }}>
            <Linkedin size={19} />
          </a>
          <a href={`mailto:${SOCIAL.email}`} aria-label="Email" style={{ color: C.muted }}>
            <Mail size={19} />
          </a>
        </div>
      </section>

      {/* Projects */}
      <section
        id="projects"
        className="px-6 md:px-12 py-16 md:py-20"
        style={{ background: C.section, borderTop: `1px solid ${C.line}` }}
      >
        <h2 className="font-bold" style={{ fontSize: "1.5rem" }}>
          Projects
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8 max-w-4xl">
          {PROJECTS.map((p) => (
            <div
              key={p.title}
              className="rounded-lg p-6 flex flex-col"
              style={{ background: C.bg, border: `1px solid ${C.line}` }}
            >
              <h3 className="font-semibold" style={{ fontSize: "1.1rem" }}>
                {p.title}
              </h3>
              <p className="text-sm mt-2" style={{ color: C.muted, lineHeight: 1.6 }}>
                {p.description}
              </p>
              <p className="text-xs mt-3 italic" style={{ color: C.muted }}>
                {p.role}
              </p>
              <div className="flex flex-wrap gap-2 mt-4">
                {p.tags.map((t) => (
                  <span
                    key={t}
                    className="text-xs px-2.5 py-1 rounded-full font-medium"
                    style={{ background: C.accentSoft, color: C.accent }}
                  >
                    {t}
                  </span>
                ))}
              </div>
              <div className="flex gap-4 mt-5 text-sm font-medium">
                <a href={p.codeUrl} className="flex items-center gap-1.5" style={{ color: C.ink }}>
                  <Github size={14} /> Code
                </a>
                {p.demoUrl && (
                  <a href={p.demoUrl} className="flex items-center gap-1.5" style={{ color: C.ink }}>
                    <ExternalLink size={14} /> Live demo
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="px-6 md:px-12 py-16 md:py-20">
        <h2 className="font-bold" style={{ fontSize: "1.5rem" }}>
          Skills
        </h2>
        <div className="flex flex-wrap gap-2.5 mt-6 max-w-2xl">
          {SKILLS.map((s) => (
            <span
              key={s}
              className="text-sm px-3.5 py-2 rounded-md font-medium"
              style={{ border: `1px solid ${C.line}`, color: C.ink }}
            >
              {s}
            </span>
          ))}
        </div>
          <p className="text-xs font-medium mt-8" style={{ color: C.muted }}>
          ALSO FAMILIAR WITH
        </p>
        <div className="flex flex-wrap gap-2.5 mt-3 max-w-2xl">
          {SKILLS_SECONDARY.map((s) => (
            <span
              key={s}
              className="text-sm px-3.5 py-2 rounded-md font-medium"
              style={{ color: C.muted, background: C.section }}
            >
              {s}
            </span>
          ))}
        </div>
      </section>

      {/* Certifications & Achievements */}
      <section
        id="certifications"
        className="px-6 md:px-12 py-16 md:py-20"
        style={{ background: C.section, borderTop: `1px solid ${C.line}` }}
      >
        <h2 className="font-bold" style={{ fontSize: "1.5rem" }}>
          Certifications & Achievements
        </h2>
        <div className="flex flex-col gap-3 mt-6 max-w-2xl">
          {CERTIFICATIONS.map((c) => (
            <div
              key={c.name}
              className="flex items-center justify-between px-4 py-3 rounded-md"
              style={{ background: C.bg, border: `1px solid ${C.line}` }}
            >
              <div>
                <p className="font-medium text-sm">{c.name}</p>
                <p className="text-xs mt-0.5" style={{ color: C.muted }}>
                  {c.issuer}
                </p>
              </div>
              <span className="text-xs font-medium" style={{ color: C.accent }}>
                {c.year}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Education */}
      <section
        id="education"
        className="px-6 md:px-12 py-16 md:py-20"
        style={{ background: C.section, borderTop: `1px solid ${C.line}` }}
      >
        <h2 className="font-bold" style={{ fontSize: "1.5rem" }}>
          Education
        </h2>
        <div className="flex items-start gap-4 mt-6 max-w-2xl">
          <div
            className="rounded-md p-2.5 shrink-0"
            style={{ background: C.accentSoft, color: C.accent }}
          >
            <GraduationCap size={20} />
          </div>
          <div>
            <p className="font-semibold">{EDUCATION.school}</p>
            <p style={{ color: C.muted }}>{EDUCATION.degree}</p>
            <p className="text-sm mt-1" style={{ color: C.muted }}>
              {EDUCATION.period}
            </p>
            {EDUCATION.note && (
              <p className="text-sm mt-2" style={{ color: C.muted }}>
                {EDUCATION.note}
              </p>
            )}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="px-6 md:px-12 py-16 md:py-20 max-w-lg">
        <h2 className="font-bold" style={{ fontSize: "1.5rem" }}>
          Contact
        </h2>
        <p className="text-sm mt-3" style={{ color: C.muted, lineHeight: 1.6 }}>
          Fill this in and it'll land straight in your inbox — no backend
          required (see the TODO near the top of the file to connect your own
          Formspree endpoint).
        </p>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4 mt-6">
          <input
            required
            name="name"
            placeholder="Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="text-sm px-3.5 py-2.5 rounded-md"
            style={{ border: `1px solid ${C.line}` }}
          />
          <input
            required
            type="email"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="text-sm px-3.5 py-2.5 rounded-md"
            style={{ border: `1px solid ${C.line}` }}
          />
          <textarea
            required
            rows={4}
            name="message"
            placeholder="Message"
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            className="text-sm px-3.5 py-2.5 rounded-md resize-none"
            style={{ border: `1px solid ${C.line}` }}
          />
          <button
            type="submit"
            disabled={status === "sending"}
            className="text-sm font-medium px-5 py-2.5 rounded-md self-start"
            style={{ background: C.ink, color: "#fff", opacity: status === "sending" ? 0.6 : 1 }}
          >
            {status === "sending" ? "Sending..." : "Send message"}
          </button>
          {status === "sent" && (
            <p className="text-sm" style={{ color: C.accent }}>
              Thanks — your message was sent.
            </p>
          )}
          {status === "error" && (
            <p className="text-sm" style={{ color: "#B3261E" }}>
              Something went wrong — make sure you've added your Formspree
              endpoint at the top of the file.
            </p>
          )}
        </form>
      </section>

      <footer
        className="px-6 md:px-12 py-8 text-sm flex justify-between"
        style={{ borderTop: `1px solid ${C.line}`, color: C.muted }}
      >
        <span>© {new Date().getFullYear()} {PROFILE.name}</span>
        <span>{PROFILE.location}</span>
      </footer>
    </div>
  );
}
