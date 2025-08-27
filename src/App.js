import React, { useState } from "react";

/**
 * Ethics in Medicine & Science Club
 * Zero-dependency React single file (works in CodeSandbox React template)
 * - Monthly meetings, open to all, discussion-first
 * - Replace CONTACT_EMAIL and CAMPUS below
 */

const CLUB_NAME = "Ethics in Medicine & Science Club";
const TAGLINE = "Open, curious, and future-focused.";
const MEETING_BLURB = "We meet once a month. Everyone is welcome!";
const CONTACT_EMAIL = "Chirstopher.dunn@g.austincc.edu"; // <- replace
const CAMPUS = "ACC • Hays Campus"; // <- adjust if needed

const shortDesc =
  "The Ethics in Medicine and Science Club meets once a month to welcome all students in open discussions about the ethical challenges and implications of modern and future scientific and medical advances.";
const longDesc =
  "The Ethics in Medicine and Science Club provides a space for students from all backgrounds to engage in meaningful conversations about the ethical questions that shape modern and future developments in medicine and science. Meeting once a month, we explore topics ranging from medical technology and genetic engineering to AI in healthcare and research ethics. Our goal is to encourage curiosity, critical thinking, and respectful dialogue—anyone with an interest is welcome to join.";

const topics = [
  {
    title: "AI in Healthcare",
    desc: "Bias, safety, and responsibility in clinical decision support and diagnostics.",
    icon: BrainIcon,
  },
  {
    title: "Genetic Engineering",
    desc: "CRISPR, germline edits, and equitable access to transformative therapies.",
    icon: BeakerIcon,
  },
  {
    title: "Research Ethics",
    desc: "Informed consent, data privacy, and reproducibility in modern science.",
    icon: ShieldIcon,
  },
  {
    title: "Public Health & Equity",
    desc: "Resource allocation, global health, and communication during crises.",
    icon: UsersIcon,
  },
];

// ---- Simple inline SVG icon components (no external deps) ----
function BrainIcon(props) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="24"
      height="24"
      aria-hidden
      {...props}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M15.5 4.5a2.5 2.5 0 0 1 2.5 2.5v2a2 2 0 0 1 2 2v1a3.5 3.5 0 0 1-3.5 3.5h-2" />
      <path d="M8.5 4.5A2.5 2.5 0 0 0 6 7v2a2 2 0 0 0-2 2v1A3.5 3.5 0 0 0 7.5 15.5h2" />
      <path d="M12 2v20" />
      <path d="M8 7h4" />
      <path d="M12 12H7.5" />
      <path d="M12 16h4.5" />
    </svg>
  );
}

function BeakerIcon(props) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="24"
      height="24"
      aria-hidden
      {...props}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M9 3h6" />
      <path d="M10 3v5l-5.5 9.5A2 2 0 0 0 6.2 20H17.8a2 2 0 0 0 1.7-2.5L14 8V3" />
      <path d="M6 16h12" />
    </svg>
  );
}

function ShieldIcon(props) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="24"
      height="24"
      aria-hidden
      {...props}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 2l7 4v6c0 5-3.5 8-7 10-3.5-2-7-5-7-10V6l7-4z" />
      <path d="M9.5 12h5" />
    </svg>
  );
}

function UsersIcon(props) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="24"
      height="24"
      aria-hidden
      {...props}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="9" cy="8" r="3" />
      <path d="M2 21c0-3.3 2.7-6 6-6" />
      <circle cx="17" cy="9" r="3" />
      <path d="M22 21c0-3.3-2.7-6-6-6" />
    </svg>
  );
}

function CalendarIcon(props) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="24"
      height="24"
      aria-hidden
      {...props}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="3" y="4" width="18" height="18" rx="2" />
      <path d="M16 2v4M8 2v4M3 10h18" />
    </svg>
  );
}

function CheckIcon(props) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="20"
      height="20"
      aria-hidden
      {...props}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M20 6L9 17l-5-5" />
    </svg>
  );
}

function ChevronRightIcon(props) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="16"
      height="16"
      aria-hidden
      {...props}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M9 18l6-6-6-6" />
    </svg>
  );
}

// ---- Reusable tiny UI atoms (unstyled HTML + classNames styled below) ----
function Card({ children, className = "" }) {
  return <div className={`card ${className}`}>{children}</div>;
}

function Button({ children, className = "", as = "button", ...rest }) {
  const As = as;
  return (
    <As className={`btn ${className}`} {...rest}>
      {children}
    </As>
  );
}

// ---- Main App ----
export default function App() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch (e) {
      // fallback: do nothing
    }
  };

  return (
    <div className="page">
      <StyleTag />

      {/* Navbar */}
      <nav className="nav">
        <div className="nav-inner">
          <div className="nav-left">
            <div className="logo">
              <BrainIcon />
            </div>
            <div className="brand">
              <div className="brand-title">{CLUB_NAME}</div>
              <div className="brand-sub">{CAMPUS}</div>
            </div>
          </div>
          <div className="nav-links">
            <a href="#about">About</a>
            <a href="#meetings">Meetings</a>
            <a href="#topics">Topics</a>
            <a href="#join">Join</a>
            <a href="#faq">FAQ</a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <header className="hero">
        <div className="hero-grid">
          <div>
            <h1 className="headline">Ethics in Medicine & Science</h1>
            <p className="tagline">{TAGLINE}</p>

            <div className="spacer-16" />

            <Card>
              <div className="media">
                <CalendarIcon />
                <div>
                  <div className="card-title">Monthly meetings</div>
                  <div className="muted">{MEETING_BLURB}</div>
                </div>
              </div>
            </Card>

            <div className="spacer-12" />

            <div className="actions">
              <a href="#join">
                <Button>Join the mailing list</Button>
              </a>
              <a href="#about">
                <Button className="btn-outline">Learn more</Button>
              </a>
            </div>
          </div>

          <div className="hero-side">
            <Card>
              <ul className="checklist">
                <li>
                  <CheckIcon /> <b>Open to all</b> — no prerequisites.
                </li>
                <li>
                  <CheckIcon /> <b>Discussion-first</b> — respectful, curious,
                  rigorous.
                </li>
                <li>
                  <CheckIcon /> <b>Interdisciplinary</b> — medicine, science,
                  policy, AI.
                </li>
              </ul>
            </Card>
          </div>
        </div>
      </header>

      {/* About */}
      <section id="about" className="section">
        <div className="grid-3">
          <div className="col-span-2">
            <h2 className="h2">About the club</h2>
            <p className="body">{shortDesc}</p>
            <p className="body">{longDesc}</p>
          </div>

          <Card>
            <h3 className="h3">Quick facts</h3>
            <ul className="bullets">
              <li>
                <ChevronRightIcon /> Monthly, hour(ish) long meetings
              </li>
              <li>
                <ChevronRightIcon /> Student-led roundtables
              </li>
              <li>
                <ChevronRightIcon /> Open to all majors and years
              </li>
              <li>
                <ChevronRightIcon /> Lots of cool people :)
              </li>
            </ul>
          </Card>
        </div>
      </section>

      {/* Meetings */}
      <section id="meetings" className="section">
        <div className="grid-2">
          <div>
            <h2 className="h2">Meetings</h2>
            <p className="body">
              We meet once a month on campus (room TBD). Each session features a
              brief overview of the topic, small-group discussion, and
              actionable takeaways.
            </p>

            <div className="spacer-8" />

            <Card>
              <div className="media">
                <CalendarIcon />
                <div>
                  <div className="card-title">
                    Next date:{" "}
                    <span className="muted">Decided at each meeting</span>
                  </div>
                  <div className="muted">Location: Hays Campus • Room TBD</div>
                  <div className="muted"></div>
                </div>
              </div>
            </Card>
          </div>

          <div id="topics">
            <h3 className="h3">Sample discussion prompts</h3>
            <div className="topic-grid">
              {topics.map((t, i) => {
                const Icon = t.icon;
                return (
                  <Card key={i}>
                    <div className="media align-start">
                      <div className="icon">
                        <Icon />
                      </div>
                      <div>
                        <div className="card-title">{t.title}</div>
                        <div className="muted">{t.desc}</div>
                      </div>
                    </div>
                  </Card>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Join */}
      <section id="join" className="section">
        <div className="grid-3">
          <div className="col-span-2">
            <h2 className="h2">Join the mailing list</h2>
            <p className="body">
              Drop your info so we can share dates, topics, and opportunities.
            </p>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                alert(
                  "Thanks! Replace this with your form handler or Google Form."
                );
              }}
              className="form"
            >
              <div className="form-row">
                <input required placeholder="Full name" />
                <input required type="email" placeholder="Email" />
              </div>
              <textarea placeholder="What topics interest you?" rows={5} />
              <Button type="submit">Sign up</Button>
            </form>
          </div>

          <Card>
            <h3 className="h3">Officer roles</h3>
            <ul className="bullets">
              <li>
                <ChevronRightIcon /> President — lead vision & meetings
              </li>
              <li>
                <ChevronRightIcon /> Vice President — programming & guests
              </li>
              <li>
                <ChevronRightIcon /> Secretary — logistics & notes
              </li>
              <li>
                <ChevronRightIcon /> Social Media — flyers, socials,
                partnerships
              </li>
            </ul>
          </Card>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="section">
        <h2 className="h2">FAQ</h2>
        <div className="grid-2">
          <Card>
            <div className="faq-q">Who can join?</div>
            <div className="muted">
              Anyone—this club is open to all majors and experience levels.
            </div>
          </Card>
          <Card>
            <div className="faq-q">How often do you meet?</div>
            <div className="muted">
              We meet once a month for 60–75 minutes. Join the list for dates.
            </div>
          </Card>
          <Card>
            <div className="faq-q">Is there a membership fee?</div>
            <div className="muted">Nope. We want this to be accessible.</div>
          </Card>
          <Card>
            <div className="faq-q">How do I get involved as a leader?</div>
            <div className="muted">
              We announce openings each term. Express interest when you sign up.
            </div>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-grid">
          <div>
            <div className="brand-title">{CLUB_NAME}</div>
            <div className="muted">{MEETING_BLURB}</div>
          </div>
          <div className="footer-actions">
            <Button
              as="a"
              href={`mailto:${CONTACT_EMAIL}`}
              className="btn-outline"
            >
              Contact
            </Button>
            <Button className="btn-outline" onClick={handleCopy}>
              {copied ? "Email copied" : "Copy email"}
            </Button>
          </div>
        </div>
      </footer>
    </div>
  );
}

// ---- Embedded CSS (scoped to this file) ----
function StyleTag() {
  return (
    <style>{`
      :root {
        --bg: #fafafa;
        --panel: #ffffff;
        --text: #111827;
        --muted: #6b7280;
        --line: #e5e7eb;
        --ring: rgba(17, 24, 39, 0.08);
        --accent: #111827;
      }
      * { box-sizing: border-box; }
      html, body, #root { height: 100%; }
      body { margin: 0; font-family: ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, "Apple Color Emoji", "Segoe UI Emoji"; color: var(--text); background: linear-gradient(#fff, #f7f7f7); }
      a { color: inherit; text-decoration: none; }
      .page { min-height: 100vh; display: flex; flex-direction: column; }

      .nav { position: sticky; top: 0; z-index: 50; backdrop-filter: saturate(180%) blur(8px); background: rgba(255,255,255,0.8); border-bottom: 1px solid var(--line); }
      .nav-inner { max-width: 1120px; margin: 0 auto; padding: 12px 16px; display: flex; align-items: center; justify-content: space-between; }
      .nav-left { display: flex; align-items: center; gap: 10px; }
      .logo { height: 36px; width: 36px; border-radius: 12px; background: var(--accent); color: #fff; display: grid; place-items: center; }
      .brand-title { font-weight: 700; }
      .brand-sub { font-size: 12px; color: var(--muted); margin-top: -2px; }
      .nav-links { display: none; gap: 18px; font-size: 14px; }
      @media (min-width: 768px) { .nav-links { display: flex; } }
      .nav-links a { opacity: 0.85; }
      .nav-links a:hover { opacity: 1; }

      .hero { max-width: 1120px; margin: 0 auto; padding: 32px 16px 40px; }
      .hero-grid { display: grid; gap: 24px; }
      @media (min-width: 900px) { .hero-grid { grid-template-columns: 1fr 1fr; align-items: center; } }
      .headline { font-size: 36px; line-height: 1.15; margin: 0; font-weight: 800; letter-spacing: -0.02em; }
      @media (min-width: 768px) { .headline { font-size: 48px; } }
      .tagline { margin-top: 8px; font-size: 18px; color: var(--muted); }

      .card { background: var(--panel); border: 1px solid var(--line); border-radius: 16px; padding: 16px; box-shadow: 0 1px 2px var(--ring); }
      .card-title { font-weight: 600; margin-bottom: 2px; }
      .media { display: flex; gap: 12px; align-items: center; }
      .align-start { align-items: flex-start; }
      .icon { color: #111; }

      .checklist { list-style: none; padding: 0; margin: 0; display: grid; gap: 10px; }
      .checklist li { display: flex; align-items: center; gap: 10px; font-size: 14px; }

      .actions { display: flex; gap: 10px; flex-wrap: wrap; }
      .btn { display: inline-flex; align-items: center; justify-content: center; padding: 10px 14px; border-radius: 12px; font-weight: 600; background: var(--accent); color: #fff; border: 1px solid var(--accent); cursor: pointer; }
      .btn:hover { filter: brightness(0.95); }
      .btn-outline { background: #fff; color: var(--text); border: 1px solid var(--line); }
      .btn-outline:hover { background: #f8f8f8; }

      .spacer-16 { height: 16px; }
      .spacer-12 { height: 12px; }
      .spacer-8 { height: 8px; }

      .section { max-width: 1120px; margin: 0 auto; padding: 16px 16px 28px; }
      .grid-3 { display: grid; gap: 16px; }
      .grid-2 { display: grid; gap: 16px; }
      @media (min-width: 900px) { .grid-3 { grid-template-columns: 2fr 1fr; } }
      @media (min-width: 900px) { .grid-2 { grid-template-columns: 1fr 1fr; } }
      .col-span-2 { grid-column: span 2; }
      .h2 { font-size: 24px; font-weight: 800; margin: 8px 0 8px; letter-spacing: -0.01em; }
      .h3 { font-weight: 700; margin: 4px 0 8px; }
      .body { color: #1f2937; line-height: 1.6; }

      .bullets { list-style: none; padding: 0; margin: 0; display: grid; gap: 10px; font-size: 14px; color: #111; }
      .bullets li { display: flex; align-items: center; gap: 8px; color: #111; }
      .muted { color: var(--muted); font-size: 14px; }

      .topic-grid { display: grid; gap: 12px; }
      @media (min-width: 600px) { .topic-grid { grid-template-columns: 1fr 1fr; } }

      .form { display: grid; gap: 10px; margin-top: 8px; }
      .form-row { display: grid; gap: 10px; }
      @media (min-width: 600px) { .form-row { grid-template-columns: 1fr 1fr; } }
      input, textarea { width: 100%; padding: 10px 12px; border-radius: 10px; border: 1px solid var(--line); font-size: 14px; outline: none; }
      input:focus, textarea:focus { border-color: #cbd5e1; box-shadow: 0 0 0 4px rgba(17, 24, 39, 0.06); }

      .faq-q { font-weight: 600; margin-bottom: 4px; }

      .footer { margin-top: 16px; border-top: 1px solid var(--line); background: #fff; }
      .footer-grid { max-width: 1120px; margin: 0 auto; padding: 18px 16px; display: grid; gap: 10px; }
      @media (min-width: 900px) { .footer-grid { grid-template-columns: 1fr auto; align-items: center; } }
      .footer-actions { display: flex; gap: 10px; flex-wrap: wrap; justify-self: start; }
      @media (min-width: 900px) { .footer-actions { justify-self: end; } }
    `}</style>
  );
}
