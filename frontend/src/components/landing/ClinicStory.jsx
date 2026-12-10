// Landing page story: one student's clinic visit, told in six chapters.
// Wide and tall screens: chapters scroll beside a sticky stage. Otherwise each scene sits under its chapter.
// All numbers here are sample data, nothing is read from the server.
import { useEffect, useRef, useState } from "react";
import {
  Activity,
  Brain,
  Check,
  DoorOpen,
  HeartPulse,
  Megaphone,
  Pill,
  RotateCcw,
  Send,
  Smartphone,
  Stethoscope,
  Thermometer,
  TrendingUp,
  TriangleAlert,
  Utensils,
} from "lucide-react";
import "../../styles/landing/ClinicStory.css";

const SYMPTOMS = [
  { id: "headache", label: "Headache", icon: Brain, temp: 36.7, pulse: 82, bp: 110, medicine: "Paracetamol" },
  { id: "fever", label: "Fever", icon: Thermometer, temp: 38.4, pulse: 98, bp: 116, medicine: "Paracetamol" },
  { id: "stomach", label: "Stomach ache", icon: Utensils, temp: 36.8, pulse: 86, bp: 112, medicine: "Antacid" },
];

const CHAPTERS = [
  { id: "arrive", icon: DoorOpen, who: "Student", title: "Feeling unwell", line: "Pick what hurts." },
  { id: "vitals", icon: HeartPulse, who: "Nurse", title: "Vital signs", line: "The nurse checks and records." },
  { id: "medicine", icon: Pill, who: "Nurse", title: "Medicine given", line: "Stock updates by itself." },
  { id: "sms", icon: Smartphone, who: "Parent", title: "Home knows", line: "The parent gets a text." },
  { id: "checkup", icon: Stethoscope, who: "Doctor", title: "Doctor check-up", line: "Wait by number, not in line." },
  { id: "trends", icon: TrendingUp, who: "Nurse", title: "Clinic learns", line: "See what is going around." },
];

const STOCK = 24;
const MY_NUMBER = 5;
const FIRST_NUMBER = 3;
const WEEK = [
  { id: "headache", label: "Headache", count: 11 },
  { id: "fever", label: "Fever", count: 7 },
  { id: "stomach", label: "Stomach ache", count: 5 },
  { id: "cough", label: "Cough", count: 9 },
];

const prefersReducedMotion = () => window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

function useMediaQuery(query) {
  const [matches, setMatches] = useState(() => !!window.matchMedia?.(query).matches);
  useEffect(() => {
    const list = window.matchMedia?.(query);
    if (!list) return undefined;
    const update = () => setMatches(list.matches);
    update();
    list.addEventListener("change", update);
    return () => list.removeEventListener("change", update);
  }, [query]);
  return matches;
}

// Counts from 0 to the target once `run` is true.
function useCountUp(target, run) {
  const [value, setValue] = useState(run ? target : 0);
  useEffect(() => {
    if (!run) {
      setValue(0);
      return undefined;
    }
    if (prefersReducedMotion()) {
      setValue(target);
      return undefined;
    }
    let frame;
    const start = performance.now();
    const tick = (now) => {
      const t = Math.min(1, (now - start) / 900);
      setValue(target * (1 - (1 - t) ** 3));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [target, run]);
  return value;
}

function ActionButton({ icon: Icon, label, done, onClick }) {
  return (
    <button
      type="button"
      className={`cs-action ${done ? "is-done" : ""}`}
      onClick={onClick}
      aria-label={label}
      title={label}
      aria-disabled={done}
    >
      {done ? <Check aria-hidden="true" /> : <Icon aria-hidden="true" />}
    </button>
  );
}

function ArriveScene({ symptom, onPick }) {
  const Icon = symptom.icon;
  return (
    <>
      <div className="cs-art">
        <svg viewBox="0 0 320 180" role="img" aria-label={`A student with ${symptom.label.toLowerCase()} walks to the clinic`}>
          <rect className="cs-fill-soft" x="0" y="0" width="320" height="180" rx="16" />
          <rect className="cs-fill-card" x="196" y="40" width="84" height="124" rx="6" />
          <rect className="cs-fill-brand" x="208" y="76" width="60" height="88" rx="4" />
          <circle className="cs-fill-yellow" cx="256" cy="122" r="4" />
          <path className="cs-fill-critical" d="M232 48h12v8h8v12h-8v8h-12v-8h-8V56h8z" />
          <rect className="cs-fill-line" x="20" y="164" width="280" height="4" rx="2" />
          <g className="cs-walker">
            <rect className="cs-fill-yellow" x="68" y="94" width="20" height="36" rx="8" />
            <circle className="cs-fill-brand" cx="104" cy="70" r="18" />
            <rect className="cs-fill-brand" x="84" y="92" width="40" height="48" rx="16" />
            <rect className="cs-fill-brand" x="90" y="132" width="11" height="32" rx="5" />
            <rect className="cs-fill-brand" x="108" y="132" width="11" height="32" rx="5" />
          </g>
        </svg>
        <span key={symptom.id} className="cs-bubble" aria-hidden="true"><Icon /></span>
      </div>
      <div className="cs-chips" role="group" aria-label="What hurts?">
        {SYMPTOMS.map((s) => {
          const ChipIcon = s.icon;
          return (
            <button key={s.id} type="button" className="cs-chip" aria-pressed={s.id === symptom.id} onClick={() => onPick(s.id)}>
              <ChipIcon aria-hidden="true" />
              {s.label}
            </button>
          );
        })}
      </div>
    </>
  );
}

function VitalsScene({ symptom, taken, onTake }) {
  const temp = useCountUp(symptom.temp, taken);
  const pulse = useCountUp(symptom.pulse, taken);
  const bp = useCountUp(symptom.bp, taken);
  const high = symptom.temp > 37.8;
  return (
    <>
      <div className={`cs-monitor ${taken ? "is-live" : ""}`}>
        <svg viewBox="0 0 320 90" aria-hidden="true">
          <path
            className="cs-ecg"
            pathLength="1"
            d="M0 50h50l10-8 10 8h22l8-36 12 62 10-26h40l10-8 10 8h22l8-36 12 62 10-26h56"
          />
        </svg>
      </div>
      <dl className="cs-readings">
        <div>
          <dt>Temperature</dt>
          <dd>{taken ? `${temp.toFixed(1)} °C` : "--"}</dd>
        </div>
        <div>
          <dt>Pulse</dt>
          <dd>{taken ? Math.round(pulse) : "--"}</dd>
        </div>
        <div>
          <dt>Blood pressure</dt>
          <dd>{taken ? `${Math.round(bp)}/${Math.round(bp * 0.65)}` : "--"}</dd>
        </div>
      </dl>
      <div className="cs-foot">
        <ActionButton icon={Activity} label="Take vital signs" done={taken} onClick={onTake} />
        <p role="status">
          {taken && (
            <span className={`cs-pill ${high ? "is-critical" : "is-ok"}`}>
              {high ? <TriangleAlert aria-hidden="true" /> : <Check aria-hidden="true" />}
              {high ? "High temperature" : "All normal"}
            </span>
          )}
        </p>
      </div>
    </>
  );
}

function MedicineScene({ symptom, given, onGive }) {
  const left = given ? STOCK - 1 : STOCK;
  return (
    <>
      <p className="cs-big-label">{symptom.medicine}</p>
      <div className="cs-shelf" aria-hidden="true">
        {Array.from({ length: STOCK }, (_, i) => (
          <span key={i} className={`cs-capsule ${given && i === STOCK - 1 ? "is-gone" : ""}`} />
        ))}
      </div>
      <div className="cs-foot">
        <ActionButton icon={Pill} label={`Give ${symptom.medicine}`} done={given} onClick={onGive} />
        <p role="status" className="cs-stock"><strong>{left}</strong> in stock</p>
      </div>
    </>
  );
}

function SmsScene({ symptom, sms, onSend }) {
  return (
    <>
      <div className="cs-phone">
        <span className="cs-phone-notch" aria-hidden="true" />
        <div className="cs-phone-screen" role="status">
          {sms === "idle" && <Smartphone className="cs-phone-idle" aria-label="No new message" />}
          {sms === "sending" && (
            <span className="cs-typing" aria-label="Sending message"><i /><i /><i /></span>
          )}
          {sms === "sent" && (
            <p className="cs-sms">
              <strong>STI Clinic</strong>
              Your child visited the clinic for {symptom.label.toLowerCase()}. {symptom.medicine} was given.
            </p>
          )}
        </div>
      </div>
      <div className="cs-foot">
        <ActionButton icon={Send} label="Send SMS to parent" done={sms === "sent"} onClick={onSend} />
      </div>
    </>
  );
}

function CheckupScene({ serving, onNext, onReset }) {
  const mine = serving === MY_NUMBER;
  return (
    <>
      <div className={`cs-board ${mine ? "is-mine" : ""}`} role="status">
        <span>{mine ? "Your turn" : "In session"}</span>
        <strong key={serving}>#{serving}</strong>
      </div>
      <ol className="cs-queue">
        {Array.from({ length: MY_NUMBER - FIRST_NUMBER + 1 }, (_, i) => {
          const n = FIRST_NUMBER + i;
          const state = n < serving ? "Done" : n === serving ? "Now" : "Waiting";
          return (
            <li key={n} className={`is-${state.toLowerCase()}`}>
              <strong>#{n}</strong>
              <span>{n === MY_NUMBER ? `${state} (you)` : state}</span>
            </li>
          );
        })}
      </ol>
      <div className="cs-foot">
        {mine ? (
          <ActionButton icon={RotateCcw} label="Restart the queue" onClick={onReset} />
        ) : (
          <ActionButton icon={Megaphone} label="Call next number" onClick={onNext} />
        )}
      </div>
    </>
  );
}

function TrendsScene({ symptom, onReplay }) {
  const rows = WEEK.map((w) => ({ ...w, count: w.count + (w.id === symptom.id ? 1 : 0) }));
  const max = Math.max(...rows.map((r) => r.count));
  return (
    <>
      <p className="cs-big-label">This week</p>
      <ul className="cs-bars">
        {rows.map((r) => (
          <li key={r.id} className={r.id === symptom.id ? "is-you" : ""}>
            <span className="cs-bar-name">{r.label}{r.id === symptom.id ? " (you)" : ""}</span>
            <span className="cs-bar-track" aria-hidden="true">
              <span className="cs-bar-fill" style={{ "--share": r.count / max }} />
            </span>
            <strong>{r.count}</strong>
          </li>
        ))}
      </ul>
      <div className="cs-foot">
        <ActionButton icon={RotateCcw} label="Replay the story" onClick={onReplay} />
      </div>
    </>
  );
}

export default function ClinicStory() {
  const wide = useMediaQuery("(min-width: 60rem) and (min-height: 38rem)");
  const [active, setActive] = useState(0);
  const [symptomId, setSymptomId] = useState(SYMPTOMS[0].id);
  const [taken, setTaken] = useState(false);
  const [given, setGiven] = useState(false);
  const [sms, setSms] = useState("idle");
  const [serving, setServing] = useState(FIRST_NUMBER);
  const chapterRefs = useRef([]);
  const symptom = SYMPTOMS.find((s) => s.id === symptomId);

  // The chapter crossing the middle of the screen drives the stage.
  useEffect(() => {
    if (!window.IntersectionObserver) return undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(Number(e.target.dataset.index));
        });
      },
      { rootMargin: "-49% 0px -49% 0px" }
    );
    chapterRefs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, [wide]);

  useEffect(() => {
    if (sms !== "sending") return undefined;
    const timer = setTimeout(() => setSms("sent"), 1100);
    return () => clearTimeout(timer);
  }, [sms]);

  const goTo = (index) => {
    setActive(index);
    chapterRefs.current[index]?.scrollIntoView({
      behavior: prefersReducedMotion() ? "auto" : "smooth",
      block: "center",
    });
  };

  const reset = () => {
    setTaken(false);
    setGiven(false);
    setSms("idle");
    setServing(FIRST_NUMBER);
  };

  const pick = (id) => {
    if (id === symptomId) return;
    setSymptomId(id);
    reset();
  };

  const replay = () => {
    reset();
    goTo(0);
  };

  const sceneOf = (id) => {
    switch (id) {
      case "arrive": return <ArriveScene symptom={symptom} onPick={pick} />;
      case "vitals": return <VitalsScene symptom={symptom} taken={taken} onTake={() => setTaken(true)} />;
      case "medicine": return <MedicineScene symptom={symptom} given={given} onGive={() => setGiven(true)} />;
      case "sms": return <SmsScene symptom={symptom} sms={sms} onSend={() => sms === "idle" && setSms("sending")} />;
      case "checkup": return <CheckupScene serving={serving} onNext={() => setServing((n) => Math.min(MY_NUMBER, n + 1))} onReset={() => setServing(FIRST_NUMBER)} />;
      default: return <TrendsScene symptom={symptom} onReplay={replay} />;
    }
  };

  return (
    <section id="story" className="lp-wrap cs-section" aria-labelledby="cs-title">
      <h2 id="cs-title" className="cs-title">One clinic visit</h2>
      <p className="cs-hint">Try each step. Sample data only.</p>

      <div className="cs-grid">
        <ol className="cs-chapters">
          {CHAPTERS.map((c, i) => {
            const Icon = c.icon;
            return (
              <li
                key={c.id}
                id={`story-${c.id}`}
                data-index={i}
                ref={(el) => { chapterRefs.current[i] = el; }}
                className={`cs-chapter ${wide && active === i ? "is-active" : ""}`}
              >
                <div className="cs-chapter-text">
                  <span className="cs-chapter-icon"><Icon aria-hidden="true" /></span>
                  <div>
                    <p className="cs-who">{c.who}</p>
                    <h3>{c.title}</h3>
                    <p className="cs-line">{c.line}</p>
                  </div>
                </div>
                {!wide && <div className="cs-stage-card">{sceneOf(c.id)}</div>}
              </li>
            );
          })}
        </ol>

        {wide && (
          <div className="cs-stage">
            <nav className="cs-rail" aria-label="Story chapters">
              {CHAPTERS.map((c, i) => {
                const Icon = c.icon;
                return (
                  <button
                    key={c.id}
                    type="button"
                    className={`cs-step ${i < active ? "is-past" : ""}`}
                    onClick={() => goTo(i)}
                    aria-current={i === active ? "step" : undefined}
                    aria-label={c.title}
                    title={c.title}
                  >
                    <Icon aria-hidden="true" />
                  </button>
                );
              })}
            </nav>
            <div key={CHAPTERS[active].id} className="cs-stage-card cs-enter">
              {sceneOf(CHAPTERS[active].id)}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
