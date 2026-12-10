import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router";
import {
  FileText,
  UserCheck,
  CalendarCheck,
  ClipboardList,
  AlertTriangle,
  TrendingUp,
  BarChart2,
  Stethoscope,
  Lightbulb,
  Smartphone,
  FileCheck,
  Package,
  Pill,
  Shield,
  Send,
  ClipboardCheck,
  MessageSquare,
  LogIn,
  ArrowUp,
  ArrowDown,
  Play,
  Moon,
  Sun,
  GraduationCap,
  Users,
} from "lucide-react";
import logo from "./assets/sti-logof.png"; // Adjust path if your image is located elsewhere (e.g., ./assets/logo.png)
import "./styles/App.css";
import ClinicStory from "./components/landing/ClinicStory";
import "./styles/landing/Glass.css";
import { useTheme } from "./context/ThemeContext";

// `chapter` is the step of the clinic story that shows this role
const portals = [
  { icon: ClipboardList, role: "Nurse", what: "Logs visits and medicine", chapter: "vitals" },
  { icon: Stethoscope, role: "Doctor", what: "Handles check-ups", chapter: "checkup" },
  { icon: GraduationCap, role: "Student", what: "Keeps health records", chapter: "arrive" },
  { icon: Users, role: "Parent", what: "Gets SMS alerts", chapter: "sms" },
];

const featureGroups = [
  {
    id: "records",
    label: "Records",
    features: [
      { icon: FileText, name: "Health records", about: "Profiles, allergies, conditions" },
      { icon: UserCheck, name: "Self-service forms", about: "Students fill in their records" },
      { icon: FileCheck, name: "Requirements", about: "Deadlines per course" },
      { icon: Shield, name: "Insurance vault", about: "Insurance files in one place" },
      { icon: ClipboardList, name: "Clinic history", about: "Past visits at a glance" },
    ],
  },
  {
    id: "care",
    label: "Care",
    features: [
      { icon: CalendarCheck, name: "Health screening", about: "Schedule routine checks" },
      { icon: ClipboardList, name: "Visit log", about: "Vitals and complaints recorded" },
      { icon: AlertTriangle, name: "Incident reports", about: "First aid and emergencies" },
      { icon: Stethoscope, name: "Doctor visits", about: "Schedules and queue numbers" },
      { icon: MessageSquare, name: "SMS alerts", about: "Parents are told right away" },
    ],
  },
  {
    id: "insights",
    label: "Insights",
    features: [
      { icon: TrendingUp, name: "Health trends", about: "Common illnesses each week" },
      { icon: BarChart2, name: "Demand forecast", about: "Next month's medicine needs" },
      { icon: Lightbulb, name: "Health tips", about: "Weekly advice for students" },
      { icon: Package, name: "Medicine stock", about: "Low stock and expiry alerts" },
      { icon: Pill, name: "Dispensing", about: "Every dose is logged" },
    ],
  },
  {
    id: "requests",
    label: "Requests",
    features: [
      { icon: Smartphone, name: "Mobile portal", about: "Works on any phone" },
      { icon: Send, name: "Slip requests", about: "Ask for excuse slips online" },
      { icon: ClipboardCheck, name: "Slip issuing", about: "Nurse approves and issues" },
    ],
  },
];

export default function LandingPage() {
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();
  const [groupId, setGroupId] = useState(featureGroups[0].id);
  const group = featureGroups.find((g) => g.id === groupId);
  const dark = theme === "dark";
  const goLogin = () => navigate("/Login");
  const progressRef = useRef(null);
  const [scrolled, setScrolled] = useState(false);

  // Reading progress under the header, and the back-to-top button
  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progressRef.current?.style.setProperty("--progress", max > 0 ? Math.min(1, window.scrollY / max) : 0);
      setScrolled(window.scrollY > window.innerHeight);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="landing-page" id="top">
      <a className="skip-link" href="#main">Skip to content</a>

      {/* Header */}
      <header className="lp-header">
        <div className="lp-wrap lp-header-row">
          <div className="lp-brand">
            <img src={logo} alt="" width="194" height="148" className="lp-logo" />
            <p className="lp-brand-title">STI Baliuag Clinic</p>
          </div>
          <nav className="lp-nav" aria-label="Page sections">
            <a href="#story">How it works</a>
            <a href="#features">Features</a>
          </nav>
          <div className="lp-tools">
            <button
              type="button"
              className="lp-btn"
              onClick={toggleTheme}
              aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
              title={dark ? "Switch to light theme" : "Switch to dark theme"}
            >
              {dark ? <Sun aria-hidden="true" /> : <Moon aria-hidden="true" />}
            </button>
            <button
              type="button"
              className="lp-btn lp-btn-yellow"
              onClick={goLogin}
            >
              <LogIn aria-hidden="true" />
              Log in
            </button>
          </div>
        </div>
        <div ref={progressRef} className="lp-progress" aria-hidden="true" />
      </header>

      <main id="main" tabIndex={-1}>
        {/* Hero: campus photo behind the headline */}
        <section className="lp-hero" aria-labelledby="lp-hero-title">
          <div className="lp-wrap lp-hero-copy">
            <div className="lp-hero-panel">
              <h1 id="lp-hero-title" className="lp-hero-title">
                Student Health Management &amp; Monitoring System
              </h1>
              <p className="lp-hero-lead">
                Clinic visits, health records and parent alerts in one place.
              </p>
              <div className="lp-hero-actions">
                <button
                  type="button"
                  className="lp-btn lp-btn-yellow lp-btn-lg"
                  onClick={goLogin}
                >
                  <LogIn aria-hidden="true" />
                  Log in
                </button>
                <a className="lp-btn lp-btn-ghost lp-btn-lg" href="#story" aria-label="Follow a clinic visit" title="Follow a clinic visit">
                  <Play aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Portals, overlapping the bottom of the photo */}
        <nav className="lp-wrap lp-portals-wrap" aria-label="Portals">
          <ul className="lp-portals">
            {portals.map((p) => {
              const Icon = p.icon;
              return (
                <li key={p.role}>
                  <a className="lp-portal" href={`#story-${p.chapter}`} title={`See the ${p.role.toLowerCase()} in action`}>
                    <span className="lp-portal-icon"><Icon aria-hidden="true" /></span>
                    {p.role}
                    <span className="lp-portal-what">{p.what}</span>
                    <ArrowDown className="lp-portal-go" aria-hidden="true" />
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <ClinicStory />

        {/* Features, one group at a time */}
        <section id="features" className="lp-wrap lp-features" aria-labelledby="lp-features-title" tabIndex={-1}>
          <h2 id="lp-features-title" className="lp-features-title">Features</h2>

          <div className="lp-filters" role="group" aria-label="Feature groups">
            {featureGroups.map((g) => (
              <button
                key={g.id}
                type="button"
                className="lp-chip"
                aria-pressed={groupId === g.id}
                onClick={() => setGroupId(g.id)}
              >
                {g.label}
              </button>
            ))}
          </div>

          <ul className="lp-tiles">
            {group.features.map((f) => {
              const Icon = f.icon;
              return (
                <li key={f.name} className="lp-tile">
                  <span className="lp-tile-icon"><Icon aria-hidden="true" /></span>
                  {f.name}
                  <span className="lp-tile-about">{f.about}</span>
                </li>
              );
            })}
          </ul>
        </section>

        {/* Closing call to action */}
        <section className="lp-cta" aria-labelledby="lp-cta-title">
          <h2 id="lp-cta-title">Log in to your portal</h2>
          <button
            type="button"
            className="lp-btn lp-btn-yellow lp-btn-lg"
            onClick={goLogin}
          >
            <LogIn aria-hidden="true" />
            Log in
          </button>
        </section>
      </main>

      {scrolled && (
        <a className="lp-btn lp-btn-yellow lp-top" href="#top" aria-label="Back to top" title="Back to top">
          <ArrowUp aria-hidden="true" />
        </a>
      )}

      {/* Footer */}
      <footer className="lp-footer">
        <p>© {new Date().getFullYear()} STI College Baliuag</p>
      </footer>
    </div>
  );
}
