import React, { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import {
  FaArrowDown,
  FaArrowRight,
  FaArrowUp,
  FaCheck,
  FaChevronDown,
  FaChevronLeft,
  FaChevronRight,
  FaCopy,
  FaDesktop,
  FaEnvelope,
  FaExternalLinkAlt,
  FaGithub,
  FaInstagram,
  FaLinkedin,
  FaMoon,
  FaSearch,
  FaSlidersH,
  FaSun,
  FaTimes,
} from "react-icons/fa";
import { useLanguage } from "./LanguageContext";
import { translations } from "./translations";
import "./App.css";

const projectCatalog = [
  {
    id: "goNoGo",
    sortDate: "2026-11-15",
    image: "/images/projects/go-no-go/go-no-go.webp",
    link: "https://gonogogame.space/en",
    hostLabel: "gonogogame.space",
    tech: ["Three.js", "Node.js", "PostgreSQL", "NASA GMAT", "Azure", "CI/CD"],
    groups: ["backend", "cloud"],
    status: "live",
    featured: true,
  },
  {
    id: "ducat",
    sortDate: "2026-11-01",
    image: "/images/projects/ducat/ducat.webp",
    link: "https://ducatapp.com/",
    hostLabel: "ducatapp.com",
    tech: ["React", "Capacitor", "Tauri", "Supabase", "Cloudflare", "CI/CD"],
    groups: ["frontend", "backend", "cloud"],
    status: "live",
  },
  {
    id: "seenary",
    sortDate: "2026-07-26",
    image: "/images/projects/seenary/seenary.webp",
    link: "https://main.d10eewmnsih3qy.amplifyapp.com/",
    hostLabel: "amplifyapp.com",
    tech: ["Next.js", "Java", "Spring", "AWS", "CI/CD"],
    groups: ["frontend", "backend", "cloud"],
    status: "live",
  },
  {
    id: "eventfinder",
    sortDate: "2026-06-21",
    image: "/images/projects/eventfinder/eventfinder.webp",
    link: "https://event-planner-cuhua6hpb8bwc7ft.italynorth-01.azurewebsites.net/",
    hostLabel: "azurewebsites.net",
    tech: ["Next.js", "TypeScript", "API", "Azure", "CI/CD"],
    groups: ["frontend", "cloud"],
    status: "live",
  },
  {
    id: "isHormuzOpen",
    sortDate: "2026-06-21",
    image: "/images/projects/is-hormuz-open/is-hormuz-open.webp",
    link: "https://is-hormuz-open.com/",
    hostLabel: "is-hormuz-open.com",
    tech: ["TypeScript", "Cloudflare", "Hono", "CI/CD"],
    groups: ["cloud"],
    status: "live",
  },
  {
    id: "exobabel",
    sortDate: "2025-10-05",
    image: "/images/projects/exobabel/exobabel.webp",
    link: "https://witty-field-0719a7f03.2.azurestaticapps.net/",
    hostLabel: "azurestaticapps.net",
    tech: ["React", "Python", "TensorFlow", "ML", "Azure"],
    groups: ["frontend", "backend"],
    status: "live",
  },
  {
    id: "securityQuiz",
    sortDate: "2026-08-30",
    image: "/images/projects/security-quiz/security-quiz.svg",
    link: "https://information-security-quiz.pages.dev/",
    hostLabel: "pages.dev",
    tech: ["HTML", "CSS", "JavaScript", "PWA", "Cloudflare", "CI/CD"],
    groups: ["frontend", "cloud"],
    status: "live",
  },
];

// Project grid columns by viewport width (mirrors the CSS breakpoints). With two
// or more columns every project is shown; the "show more" toggle only exists on
// the single-column layout.
const INITIAL_PROJECT_LIMIT = 3;

// Column spans that keep the grid free of holes: the flagship takes a full row
// (half a row on 4 columns) and the last card stretches over any leftover cells.
function layoutSpans(count, cols, hasFlagship) {
  const spans = Array(count).fill(1);
  if (cols < 2 || count === 0) return spans;
  let used = 0;
  if (hasFlagship) {
    spans[0] = cols === 4 ? 2 : cols;
    used = spans[0] % cols;
  }
  for (let i = hasFlagship ? 1 : 0; i < count; i += 1) used = (used + 1) % cols;
  if (used !== 0) spans[count - 1] += cols - used;
  return spans;
}

function useMatchMedia(query) {
  const [matches, setMatches] = useState(() => typeof window !== "undefined" && window.matchMedia(query).matches);
  useEffect(() => {
    const media = window.matchMedia(query);
    const onChange = () => setMatches(media.matches);
    onChange();
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, [query]);
  return matches;
}

const SKILL_ALIASES = {
  "Spring Boot": ["Spring", "Spring Boot"],
  "Machine Learning": ["ML", "Machine Learning"],
  "REST API": ["API", "REST API"],
};

const projectMatchesSkill = (project, skill) => {
  const candidates = (SKILL_ALIASES[skill] || [skill]).map((s) => s.toLowerCase());
  return project.tech.some((tech) => candidates.includes(tech.toLowerCase()));
};

const socialLinks = [
  { id: "github", label: "GitHub", hint: "solomontaiwo", href: "https://github.com/solomontaiwo", Icon: FaGithub },
  { id: "linkedin", label: "LinkedIn", hint: "solomon-taiwo", href: "https://www.linkedin.com/in/solomon-taiwo", Icon: FaLinkedin },
  { id: "instagram", label: "Instagram", hint: "@solomon.taiwo", href: "https://www.instagram.com/solomon.taiwo/", Icon: FaInstagram },
];

const FILTER_KEYS = ["all", "frontend", "backend", "cloud"];
const SECTION_IDS = ["home", "projects", "skills", "about", "contact"];
const PHOTO = {
  thumb: "/images/solomon-profile-thumb.jpg",
  src: "/images/solomon-profile-photo.webp",
  width: 1400,
  height: 1368,
};

// Fetch and decode the large portrait while the browser is idle, so the zoom
// animation never starts on an image that is still downloading.
let photoPreload = null;
let photoReady = false;
const preloadPhoto = () => {
  if (photoPreload || typeof Image === "undefined") return photoPreload;
  const img = new Image();
  img.src = PHOTO.src;
  photoPreload = (img.decode ? img.decode() : Promise.resolve())
    .catch(() => {})
    .then(() => {
      photoReady = true;
    });
  return photoPreload;
};
// Resolves once the portrait is decoded, or after maxWait ms on a slow connection.
const waitForPhoto = (maxWait = 700) =>
  photoReady
    ? Promise.resolve()
    : Promise.race([preloadPhoto(), new Promise((resolve) => setTimeout(resolve, maxWait))]);

const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const runViewTransition = (update) => {
  if (typeof document !== "undefined" && typeof document.startViewTransition === "function" && !prefersReducedMotion()) {
    document.startViewTransition(() => {
      update();
    });
  } else {
    update();
  }
};

const handleSpotlightMove = (event) => {
  if (event.pointerType === "touch") return;
  const rect = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty("--mx", `${event.clientX - rect.left}px`);
  event.currentTarget.style.setProperty("--my", `${event.clientY - rect.top}px`);
};

function useScrollReveal() {
  useEffect(() => {
    const nodes = [...document.querySelectorAll("[data-reveal]")];
    if (!nodes.length) return undefined;
    if (prefersReducedMotion() || typeof IntersectionObserver === "undefined") {
      nodes.forEach((node) => node.classList.add("is-revealed"));
      return undefined;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);
}

/* ---------- Project Card ---------- */
function ProjectCard({ project, t, span = 1, isFlagship, archOpen, onToggleArch, onOpenDetails, onTechClick, activeSkill }) {
  const content = t.projects.items[project.id];
  return (
    <article
      className={`bento-card project-card${isFlagship ? " is-flagship" : ""}${span > 1 ? " is-wide" : ""}`}
      data-project-id={project.id}
      style={{
        viewTransitionName: `project-${project.id}`,
        viewTransitionClass: "project-card",
        ...(span > 1 ? { gridColumn: `span ${span}` } : null),
      }}
      onPointerMove={handleSpotlightMove}
    >
      <a
        className="project-media"
        href={project.link}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${content.title} — ${t.projects.viewProject}`}
      >
        <img src={project.image} alt="" loading={isFlagship ? "eager" : "lazy"} decoding="async" />
        <span className="live-pill">
          <span className="live-dot-static" aria-hidden="true" />
          {t.projects.status[project.status]}
        </span>
      </a>

      <div className="project-body">
        <div className="project-header-line">
          <span className="eyebrow">{content.subtitle}</span>
        </div>
        <h3>
          <a href={project.link} target="_blank" rel="noopener noreferrer">
            {content.title}
          </a>
        </h3>
        <p className="project-desc">{content.description}</p>

        <ul className="tech-chips" aria-label={t.skills.title}>
          {project.tech.map((tech) => {
            const pressed = activeSkill && activeSkill.toLowerCase() === tech.toLowerCase();
            return (
              <li key={tech}>
                <button
                  type="button"
                  className={`tech-chip-btn${pressed ? " is-active" : ""}`}
                  aria-pressed={Boolean(pressed)}
                  onClick={() => onTechClick(tech)}
                >
                  {tech}
                </button>
              </li>
            );
          })}
        </ul>

        <div className="project-actions">
          {isFlagship ? (
            <button
              type="button"
              className="arch-toggle-btn"
              aria-expanded={archOpen}
              aria-controls="flagship-arch-drawer"
              onClick={onToggleArch}
            >
              <span>{archOpen ? t.projects.hideArch : t.projects.showArch}</span>
              <FaChevronDown className={archOpen ? "is-rotated" : ""} aria-hidden="true" />
            </button>
          ) : (
            <button
              type="button"
              className="arch-toggle-btn project-open"
              data-project={project.id}
              aria-haspopup="dialog"
              onClick={(event) => onOpenDetails(project, event.currentTarget)}
            >
              <span>{t.projects.detailsCta}</span>
              <FaArrowRight aria-hidden="true" />
            </button>
          )}
          <a className="project-ext-link" href={project.link} target="_blank" rel="noopener noreferrer">
            <span>{isFlagship ? project.hostLabel : t.projects.openShort}</span>
            <FaExternalLinkAlt aria-hidden="true" />
          </a>
        </div>
      </div>

      {isFlagship && (
        <div id="flagship-arch-drawer" className={`arch-drawer${archOpen ? " is-open" : ""}`} hidden={!archOpen}>
          <div className="arch-col">
            <span className="eyebrow">{t.projects.archLabels.challenge}</span>
            <p>{content.challenge}</p>
          </div>
          <div className="arch-col">
            <span className="eyebrow">{t.projects.archLabels.architecture}</span>
            <p>{content.architecture}</p>
          </div>
          <div className="arch-col">
            <span className="eyebrow">{t.projects.archLabels.outcome}</span>
            <p>{content.outcome}</p>
          </div>
        </div>
      )}
    </article>
  );
}

/* ---------- Project Details Dialog (Centered on Desktop / Swipeable Bottom Sheet on Mobile) ---------- */
function ProjectDialog({ projectId, projects, t, closing, onSelect, onClose, onExited }) {
  const panelRef = useRef(null);
  const closeRef = useRef(null);
  const backdropRef = useRef(null);
  const drag = useRef(null);
  const index = Math.max(0, projects.findIndex((item) => item.id === projectId));
  const project = projects[index];
  const content = t.projects.items[project.id];
  const step = (delta) => onSelect(projects[(index + delta + projects.length) % projects.length].id);
  const latest = useRef({});
  latest.current = { onClose, step };

  useEffect(() => {
    closeRef.current?.focus({ preventScroll: true });
    const onKey = (event) => {
      if (event.key === "Escape") latest.current.onClose();
      else if (event.key === "ArrowRight") latest.current.step(1);
      else if (event.key === "ArrowLeft") latest.current.step(-1);
      else if (event.key === "Tab" && panelRef.current) {
        const items = [...panelRef.current.querySelectorAll("a[href], button:not([disabled])")].filter(
          (item) => item.offsetParent !== null
        );
        if (!items.length) return;
        const first = items[0];
        const last = items[items.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        } else if (!panelRef.current.contains(document.activeElement)) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, []);

  useEffect(() => {
    if (!closing) return undefined;
    const timer = window.setTimeout(onExited, 220);
    return () => window.clearTimeout(timer);
  }, [closing]); // eslint-disable-line react-hooks/exhaustive-deps

  const onDragStart = (event) => {
    drag.current = { id: event.pointerId, startY: event.clientY, dy: 0, lastY: event.clientY, lastTime: event.timeStamp, velocity: 0 };
    event.currentTarget.setPointerCapture(event.pointerId);
    panelRef.current.style.transition = "none";
  };
  const onDragMove = (event) => {
    const state = drag.current;
    if (!state || state.id !== event.pointerId) return;
    const dt = event.timeStamp - state.lastTime;
    if (dt > 0) state.velocity = (event.clientY - state.lastY) / dt;
    state.lastY = event.clientY;
    state.lastTime = event.timeStamp;
    state.dy = Math.max(0, event.clientY - state.startY);
    panelRef.current.style.transform = `translateY(${state.dy}px)`;
    backdropRef.current.style.opacity = String(Math.max(0.2, 1 - state.dy / panelRef.current.offsetHeight));
  };
  const onDragEnd = (event) => {
    const state = drag.current;
    if (!state || state.id !== event.pointerId) return;
    drag.current = null;
    const panel = panelRef.current;
    const backdrop = backdropRef.current;
    const dismiss = event.type !== "pointercancel" && state.dy > 8 && (state.dy > panel.offsetHeight * 0.25 || state.velocity > 0.6);
    if (dismiss) {
      panel.style.setProperty("--drag", `${state.dy}px`);
      backdrop.style.setProperty("--fade", backdrop.style.opacity || "1");
      onClose();
    } else {
      panel.style.transition = "transform .32s cubic-bezier(.22, 1, .36, 1)";
      panel.style.transform = "";
      backdrop.style.transition = "opacity .32s ease";
      backdrop.style.opacity = "";
    }
  };

  return (
    <div className={`dialog-overlay${closing ? " is-closing" : ""}`}>
      <div ref={backdropRef} className="dialog-backdrop" onClick={onClose} />
      <section ref={panelRef} className="dialog-panel" role="dialog" aria-modal="true" aria-labelledby="dialog-title">
        <div
          className="sheet-handle"
          onPointerDown={onDragStart}
          onPointerMove={onDragMove}
          onPointerUp={onDragEnd}
          onPointerCancel={onDragEnd}
          aria-hidden="true"
        >
          <span />
        </div>
        <button ref={closeRef} type="button" className="icon-btn dialog-close" aria-label={t.projects.close} onClick={onClose}>
          <FaTimes aria-hidden="true" />
        </button>

        <div className="dialog-media">
          <img src={project.image} alt="" decoding="async" />
        </div>

        <div className="dialog-body">
          <p className="eyebrow">{content.subtitle}</p>
          <h2 id="dialog-title">{content.title}</h2>
          <p className="dialog-desc">{content.description}</p>

          <div className="dialog-arch-grid">
            <div className="dialog-arch-box">
              <span className="eyebrow">{t.projects.archLabels.challenge}</span>
              <p>{content.challenge}</p>
            </div>
            <div className="dialog-arch-box">
              <span className="eyebrow">{t.projects.archLabels.architecture}</span>
              <p>{content.architecture}</p>
            </div>
            <div className="dialog-arch-box">
              <span className="eyebrow">{t.projects.archLabels.outcome}</span>
              <p>{content.outcome}</p>
            </div>
          </div>

          <ul className="tech-chips" aria-label={t.skills.title}>
            {project.tech.map((tech) => (
              <li key={tech}>
                <span className="tech-chip-static">{tech}</span>
              </li>
            ))}
          </ul>

          <div className="dialog-footer">
            <a className="btn-accent dialog-cta" href={project.link} target="_blank" rel="noopener noreferrer">
              <span>{t.projects.viewProject}</span>
              <FaExternalLinkAlt aria-hidden="true" />
            </a>
            <div className="dialog-nav">
              <button type="button" className="icon-btn" aria-label={t.projects.previous} onClick={() => step(-1)}>
                <FaChevronLeft aria-hidden="true" />
              </button>
              <span className="dialog-count" aria-hidden="true">
                {index + 1} / {projects.length}
              </span>
              <button type="button" className="icon-btn" aria-label={t.projects.next} onClick={() => step(1)}>
                <FaChevronRight aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

/* ---------- Portrait FLIP PhotoViewer ---------- */
function PhotoViewer({ open, visible, originRef, alt, closeLabel, onClose, onExited }) {
  const imgRef = useRef(null);
  const backdropRef = useRef(null);
  const closeRef = useRef(null);
  const animations = useRef([]);

  useLayoutEffect(() => {
    if (!visible) return undefined;
    const img = imgRef.current;
    const origin = originRef.current;
    if (!img || !origin) return undefined;
    animations.current.forEach((animation) => animation.cancel());
    const ratio = PHOTO.width / PHOTO.height;
    const width = Math.min(window.innerWidth * 0.92, 620, window.innerHeight * 0.82 * ratio);
    img.style.width = `${width}px`;
    img.style.height = `${width / ratio}px`;
    const from = origin.getBoundingClientRect();
    const to = img.getBoundingClientRect();
    const square = Math.min(to.width, to.height);
    const cropX = (to.width - square) / 2;
    const cropY = (to.height - square) * 0.3;
    const scale = from.width / square;
    const collapsed = {
      transform: `translate(${from.left - to.left - cropX * scale}px, ${from.top - to.top - cropY * scale}px) scale(${scale})`,
      clipPath: `inset(${cropY}px ${to.width - cropX - square}px ${to.height - cropY - square}px ${cropX}px round ${square / 2}px)`,
    };
    const expanded = { transform: "translate(0px, 0px) scale(1)", clipPath: "inset(0px 0px 0px 0px round 24px)" };
    const reduce = prefersReducedMotion();
    const options = { duration: reduce ? 0 : open ? 520 : 360, easing: "cubic-bezier(.22, 1, .36, 1)", fill: "both" };
    const photo = img.animate(open ? [collapsed, expanded] : [expanded, collapsed], options);
    const fade = backdropRef.current.animate(open ? [{ opacity: 0 }, { opacity: 1 }] : [{ opacity: 1 }, { opacity: 0 }], {
      ...options,
      easing: "ease",
    });
    animations.current = [photo, fade];
    if (open) closeRef.current?.focus({ preventScroll: true });
    else photo.finished.then(onExited, () => {});
    return undefined;
  }, [open, visible]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (!visible) return undefined;
    const onKey = (event) => {
      if (event.key === "Escape") onClose();
      if (event.key === "Tab") {
        event.preventDefault();
        closeRef.current?.focus();
      }
    };
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [visible, onClose]);

  if (!visible) return null;
  return (
    <div className="photo-overlay" role="dialog" aria-modal="true" aria-label={alt}>
      <div ref={backdropRef} className="photo-backdrop" onClick={onClose} />
      <img
        ref={imgRef}
        className="photo-large"
        src={PHOTO.src}
        alt={alt}
        width={PHOTO.width}
        height={PHOTO.height}
        onClick={onClose}
      />
      <button ref={closeRef} type="button" className="icon-btn photo-close" aria-label={closeLabel} onClick={onClose}>
        <FaTimes aria-hidden="true" />
      </button>
    </div>
  );
}

/* ---------- Command Palette (⌘K) ---------- */
function CommandPalette({ open, onClose, actions, t }) {
  const [query, setQuery] = useState("");
  const [cursor, setCursor] = useState(0);
  const inputRef = useRef(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter((item) => `${item.label} ${item.keywords || ""}`.toLowerCase().includes(q));
  }, [actions, query]);

  useEffect(() => {
    if (!open) return undefined;
    setQuery("");
    setCursor(0);
    const frame = window.requestAnimationFrame(() => inputRef.current?.focus());
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.cancelAnimationFrame(frame);
      document.body.style.overflow = previous;
    };
  }, [open]);

  useEffect(() => {
    setCursor(0);
  }, [query]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
      } else if (event.key === "ArrowDown") {
        event.preventDefault();
        setCursor((c) => (filtered.length ? (c + 1) % filtered.length : 0));
      } else if (event.key === "ArrowUp") {
        event.preventDefault();
        setCursor((c) => (filtered.length ? (c - 1 + filtered.length) % filtered.length : 0));
      } else if (event.key === "Enter" && filtered[cursor]) {
        event.preventDefault();
        filtered[cursor].run();
        onClose();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, filtered, cursor, onClose]);

  if (!open) return null;

  return (
    <div className="cmd-overlay" onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="cmd-dialog" role="dialog" aria-modal="true" aria-label={t.command.title}>
        <div className="cmd-search-row">
          <FaSearch className="cmd-search-icon" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            className="cmd-input"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.command.placeholder}
            aria-label={t.command.placeholder}
          />
          <button type="button" className="cmd-esc" aria-label={t.command.close} onClick={onClose}>
            ESC
          </button>
        </div>

        <div className="cmd-results" role="listbox">
          {filtered.length === 0 ? (
            <p className="cmd-empty">{t.command.empty}</p>
          ) : (
            filtered.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                role="option"
                aria-selected={idx === cursor}
                className={`cmd-item${idx === cursor ? " is-active" : ""}`}
                onMouseEnter={() => setCursor(idx)}
                onClick={() => {
                  item.run();
                  onClose();
                }}
              >
                <span className="cmd-item-main">
                  <span className="cmd-item-group">{item.group}</span>
                  <span>{item.label}</span>
                </span>
                {item.hint && <span className="cmd-item-hint">{item.hint}</span>}
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

/* ---------- Main App ---------- */
function App() {
  const { language, setLanguage } = useLanguage();
  const t = translations[language] || translations.en;

  const readThemePref = () => {
    try {
      const saved = window.localStorage.getItem("theme");
      return saved === "light" || saved === "dark" ? saved : "system";
    } catch {
      return "system";
    }
  };

  const [themePref, setThemePref] = useState(readThemePref);
  const [activeFilter, setActiveFilter] = useState("all");
  const [activeSkill, setActiveSkill] = useState(null);
  const [showAllProjects, setShowAllProjects] = useState(false);
  const [archOpen, setArchOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [headerHidden, setHeaderHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [photoState, setPhotoState] = useState("closed");
  const [dialog, setDialog] = useState(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const start = () => preloadPhoto();
    if (typeof window.requestIdleCallback === "function") {
      const id = window.requestIdleCallback(start, { timeout: 4000 });
      return () => window.cancelIdleCallback(id);
    }
    const id = window.setTimeout(start, 2000);
    return () => window.clearTimeout(id);
  }, []);

  const openPhoto = useCallback(() => {
    waitForPhoto().then(() => setPhotoState("open"));
  }, []);

  const avatarRef = useRef(null);
  const settingsBtnRef = useRef(null);
  const cmdTriggerRef = useRef(null);
  const dialogOpenerRef = useRef(null);
  const navLockRef = useRef(0);
  const copyTimerRef = useRef(null);

  useScrollReveal();

  const applyTheme = useCallback((pref) => {
    runViewTransition(() => {
      setThemePref(pref);
      try {
        if (pref === "system") window.localStorage.removeItem("theme");
        else window.localStorage.setItem("theme", pref);
      } catch {
        // Storage unavailable; theme still applies in memory.
      }
    });
  }, []);

  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const sync = () => {
      const resolved = themePref === "system" ? (media.matches ? "dark" : "light") : themePref;
      document.documentElement.setAttribute("data-theme", resolved);
    };
    sync();
    if (themePref !== "system") return undefined;
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, [themePref]);

  useEffect(() => {
    const onKey = (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setSettingsOpen(false);
        setCmdOpen((open) => !open);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (!settingsOpen) return undefined;
    const onKey = (event) => {
      if (event.key === "Escape") {
        setSettingsOpen(false);
        settingsBtnRef.current?.focus({ preventScroll: true });
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [settingsOpen]);

  useEffect(() => {
    let last = window.scrollY;
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      setScrolled(y > 16);
      setShowBackToTop(y > 520);
      if (y < 80 || y < last - 4) setHeaderHidden(false);
      else if (y > last + 6 && y > 180 && Date.now() > navLockRef.current) setHeaderHidden(true);
      if (Math.abs(y - last) > 4) last = y;

      const line = window.innerHeight * 0.38;
      let current = "home";
      SECTION_IDS.forEach((id) => {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      });
      if (window.innerHeight + y >= document.documentElement.scrollHeight - 8) {
        current = "contact";
      }
      setActiveSection(current);
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  const navRef = useRef(null);
  const [navPill, setNavPill] = useState({ visible: false });
  const measureNav = useCallback(() => {
    const link = navRef.current?.querySelector('a[aria-current="location"]');
    setNavPill((prev) => {
      if (!link || !link.offsetWidth) return prev.visible ? { ...prev, visible: false, instant: false } : prev;
      const next = { x: link.offsetLeft, y: link.offsetTop, w: link.offsetWidth, h: link.offsetHeight, visible: true };
      const same = prev.visible && prev.x === next.x && prev.y === next.y && prev.w === next.w && prev.h === next.h;
      return same ? prev : { ...next, instant: !prev.visible };
    });
  }, []);
  useLayoutEffect(measureNav, [measureNav, activeSection, language]);
  useEffect(() => {
    window.addEventListener("resize", measureNav);
    document.fonts?.ready?.then(measureNav);
    return () => window.removeEventListener("resize", measureNav);
  }, [measureNav]);

  const keepBar = () => {
    navLockRef.current = Date.now() + 1000;
    setHeaderHidden(false);
  };

  const scrollToId = useCallback((id) => {
    keepBar();
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "start" });
  }, []);

  const scrollToTop = (event) => {
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" });
  };

  const copyEmail = useCallback(() => {
    const email = t.contact.emailValue;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(email).catch(() => {});
    }
    setCopied(true);
    if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
    copyTimerRef.current = window.setTimeout(() => setCopied(false), 2200);
  }, [t.contact.emailValue]);

  useEffect(() => () => { if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current); }, []);

  const handleCategoryFilter = useCallback((key) => {
    runViewTransition(() => {
      setActiveSkill(null);
      setActiveFilter(key);
    });
  }, []);

  const handleSkillSelect = useCallback(
    (skill, shouldScroll = false) => {
      runViewTransition(() => {
        setActiveSkill((current) => {
          const next = current && current.toLowerCase() === skill.toLowerCase() ? null : skill;
          if (next) setActiveFilter("all");
          return next;
        });
      });
      if (shouldScroll) {
        window.setTimeout(() => scrollToId("projects"), 40);
      }
    },
    [scrollToId]
  );

  const isFiltered = Boolean(activeSkill) || activeFilter !== "all";

  const matchedProjects = useMemo(() => {
    return projectCatalog.filter((project) => {
      if (activeSkill) return projectMatchesSkill(project, activeSkill);
      if (activeFilter === "all") return true;
      return project.groups.includes(activeFilter);
    });
  }, [activeFilter, activeSkill]);

  const isXL = useMatchMedia("(min-width: 1680px)");
  const isLG = useMatchMedia("(min-width: 1000px)");
  const isMD = useMatchMedia("(min-width: 560px)");
  const gridCols = isXL ? 4 : isLG ? 3 : isMD ? 2 : 1;
  const initialLimit = gridCols > 1 ? Infinity : INITIAL_PROJECT_LIMIT;

  const visibleProjects = useMemo(() => {
    if (isFiltered || showAllProjects) return matchedProjects;
    return matchedProjects.slice(0, initialLimit);
  }, [isFiltered, showAllProjects, matchedProjects, initialLimit]);

  const hiddenCount = !isFiltered && Number.isFinite(initialLimit) ? Math.max(0, matchedProjects.length - initialLimit) : 0;
  const hasFlagship = Boolean(visibleProjects[0]?.featured && !activeSkill && activeFilter === "all");
  const projectSpans = useMemo(
    () => layoutSpans(visibleProjects.length, gridCols, hasFlagship),
    [visibleProjects.length, gridCols, hasFlagship],
  );

  const skillProjectCounts = useMemo(() => {
    const counts = {};
    t.skills.groups.forEach((group) => {
      [...group.core, ...group.secondary].forEach((skill) => {
        counts[skill] = projectCatalog.filter((project) => projectMatchesSkill(project, skill)).length;
      });
    });
    return counts;
  }, [t.skills.groups]);

  const openProjectDialog = useCallback((project, triggerEl) => {
    dialogOpenerRef.current = triggerEl || null;
    setDialog({ id: project.id, closing: false });
  }, []);

  const closeProjectDialog = () =>
    setDialog((current) => (current && !current.closing ? { ...current, closing: true } : current));

  const onDialogExited = () => {
    const id = dialog && dialog.id;
    setDialog(null);
    const target = document.querySelector(`.project-open[data-project="${id}"]`) || dialogOpenerRef.current;
    target?.focus?.({ preventScroll: true });
  };

  const closePhoto = () => setPhotoState((state) => (state === "open" ? "closing" : state));

  const commandActions = useMemo(() => {
    const nextTheme = () => {
      const current = document.documentElement.getAttribute("data-theme");
      applyTheme(current === "dark" ? "light" : "dark");
    };
    const baseActions = [
      {
        id: "copy-email",
        group: t.command.groups.actions,
        label: t.command.items.copyEmail,
        hint: t.contact.emailValue,
        keywords: "email mail contact copia",
        run: copyEmail,
      },
      {
        id: "toggle-theme",
        group: t.command.groups.actions,
        label: t.command.items.toggleTheme,
        hint: themePref,
        keywords: "dark light theme tema scuro chiaro",
        run: nextTheme,
      },
      {
        id: "toggle-lang",
        group: t.command.groups.actions,
        label: t.command.items.toggleLanguage,
        hint: language === "it" ? "EN" : "IT",
        keywords: "language lingua italiano english",
        run: () => setLanguage(language === "it" ? "en" : "it"),
      },
      {
        id: "nav-projects",
        group: t.command.groups.navigation,
        label: t.nav.projects,
        hint: "#projects",
        keywords: "work showcase progetti",
        run: () => scrollToId("projects"),
      },
      {
        id: "nav-skills",
        group: t.command.groups.navigation,
        label: t.nav.skills,
        hint: "#skills",
        keywords: "stack tech competenze java spring react angular",
        run: () => scrollToId("skills"),
      },
      {
        id: "nav-about",
        group: t.command.groups.navigation,
        label: t.nav.about,
        hint: "#about",
        keywords: "profile education formazione lingue",
        run: () => scrollToId("about"),
      },
      {
        id: "nav-contact",
        group: t.command.groups.navigation,
        label: t.nav.contact,
        hint: "#contact",
        keywords: "email github linkedin contatti",
        run: () => scrollToId("contact"),
      },
    ];

    const projectActions = projectCatalog.map((project) => ({
      id: `proj-${project.id}`,
      group: t.command.groups.projects,
      label: t.projects.items[project.id].title,
      hint: project.hostLabel,
      keywords: `${project.tech.join(" ")} ${t.projects.items[project.id].subtitle}`,
      run: () => openProjectDialog(project, cmdTriggerRef.current),
    }));

    return [...baseActions, ...projectActions];
  }, [t, applyTheme, copyEmail, themePref, language, setLanguage, handleCategoryFilter, scrollToId, openProjectDialog]);

  const countLabel = !isFiltered && !showAllProjects && matchedProjects.length > visibleProjects.length
    ? t.projects.countPartial
        .replace("{shown}", String(visibleProjects.length))
        .replace("{total}", String(matchedProjects.length))
    : visibleProjects.length === 1
      ? t.projects.countSingle
      : t.projects.countPlural.replace("{count}", String(visibleProjects.length));

  const mailto = `mailto:${t.contact.emailValue}`;

  const renderSkillPill = (item, isCore, index) => {
    const matches = skillProjectCounts[item] || 0;
    const isActive = activeSkill && activeSkill.toLowerCase() === item.toLowerCase();
    const variantClass = isCore ? " is-core" : "";
    if (matches > 0) {
      return (
        <li key={item} style={{ "--i": index }}>
          <button
            type="button"
            className={`skill-chip is-interactive${variantClass}${isActive ? " is-active" : ""}`}
            aria-pressed={Boolean(isActive)}
            onClick={() => handleSkillSelect(item, true)}
          >
            <span>{item}</span>
            <span className="skill-count" aria-hidden="true">
              {matches}
            </span>
          </button>
        </li>
      );
    }
    return (
      <li key={item} style={{ "--i": index }}>
        <span className={`skill-chip${variantClass}`}>{item}</span>
      </li>
    );
  };

  const renderContact = (variant, id) => (
    <section
      id={id}
      className={`contact-card ${variant}`}
      data-reveal
      style={{ "--reveal-delay": "70ms" }}
      onPointerMove={variant === "hero-contact" ? handleSpotlightMove : undefined}
    >
      <div className="contact-copy">
        <p className="eyebrow contact-eyebrow">{t.contact.eyebrow}</p>
        {variant === "contact-band" ? (
          <>
            <h2>
              <span className="copy-narrow">{t.contact.title}</span>
              <span className="copy-wide">{t.contact.closingTitle}</span>
            </h2>
            <p>
              <span className="copy-narrow">{t.contact.subtitle}</span>
              <span className="copy-wide">{t.contact.closingSubtitle}</span>
            </p>
          </>
        ) : (
          <>
            <h2>{t.contact.title}</h2>
            <p>{t.contact.subtitle}</p>
          </>
        )}
      </div>

      <div className="contact-actions-col">
        <div className="contact-primary-row">
          <a className="contact-btn-primary" href={mailto}>
            <FaEnvelope aria-hidden="true" />
            <span>{t.contact.primaryCta}</span>
            <FaArrowRight aria-hidden="true" />
          </a>
          <button
            type="button"
            className={`contact-btn-copy${copied ? " is-copied" : ""}`}
            onClick={copyEmail}
          >
            {copied ? <FaCheck aria-hidden="true" /> : <FaCopy aria-hidden="true" />}
            <span>{copied ? t.contact.copiedCta : t.contact.emailValue}</span>
          </button>
        </div>

        <ul className="contact-socials">
          {socialLinks.map(({ id: socialId, label, hint, href, Icon }) => (
            <li key={socialId}>
              <a href={href} target="_blank" rel="noopener noreferrer">
                <span className="social-left">
                  <Icon aria-hidden="true" />
                  <span>{label}</span>
                </span>
                <span className="social-hint">{hint} ↗</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );

  return (
    <div className="portfolio">
      <a className="skip-link" href="#main">
        {t.nav.skip}
      </a>

      {settingsOpen && (
        <div
          className="popover-backdrop"
          aria-hidden="true"
          onClick={() => {
            setSettingsOpen(false);
            settingsBtnRef.current?.focus({ preventScroll: true });
          }}
        />
      )}

      {/* ---------- Top Header ---------- */}
      <header
        className={`site-header${scrolled ? " is-scrolled" : ""}${headerHidden && !settingsOpen ? " is-hidden" : ""}`}
        onFocus={() => setHeaderHidden(false)}
      >
        <div className="page-width header-inner">
          <div className="brand-id">
            <button
              ref={avatarRef}
              type="button"
              className="avatar-button"
              data-hidden={photoState !== "closed"}
              aria-haspopup="dialog"
              aria-label={t.hero.openPhoto}
              onPointerEnter={preloadPhoto}
              onFocus={preloadPhoto}
              onClick={openPhoto}
            >
              <img src={PHOTO.thumb} alt="" width="40" height="40" />
            </button>
            <div className="brand-text">
              <a href="#home" className="brand-name" onClick={scrollToTop}>
                {t.hero.name}
              </a>
              <span className="brand-role">{t.hero.role}</span>
            </div>
          </div>

          <nav ref={navRef} className="desktop-nav" aria-label={t.nav.navigation}>
            <span
              className={`nav-indicator${navPill.visible ? " is-visible" : ""}${navPill.instant ? " is-instant" : ""}`}
              style={
                navPill.visible
                  ? { width: navPill.w, height: navPill.h, transform: `translate(${navPill.x}px, ${navPill.y}px)` }
                  : undefined
              }
              aria-hidden="true"
            />
            <a href="#projects" onClick={keepBar} aria-current={activeSection === "projects" ? "location" : undefined}>
              {t.nav.projects}
            </a>
            <a href="#skills" onClick={keepBar} aria-current={activeSection === "skills" ? "location" : undefined}>
              {t.nav.skills}
            </a>
            <a href="#about" onClick={keepBar} aria-current={activeSection === "about" ? "location" : undefined}>
              {t.nav.about}
            </a>
          </nav>

          <div className="header-tools">
            <button
              ref={cmdTriggerRef}
              type="button"
              className="cmd-trigger"
              aria-label={t.nav.quickActions}
              onClick={() => {
                setSettingsOpen(false);
                setCmdOpen(true);
              }}
            >
              <FaSearch aria-hidden="true" />
              <span className="cmd-trigger-label">{t.nav.quickActions}</span>
              <kbd className="cmd-kbd">⌘K</kbd>
            </button>

            <div className="settings-wrap">
              <button
                ref={settingsBtnRef}
                type="button"
                className="icon-btn settings-btn"
                aria-haspopup="true"
                aria-expanded={settingsOpen}
                aria-label={t.nav.more}
                title={t.nav.more}
                onClick={() => setSettingsOpen((open) => !open)}
              >
                <FaSlidersH aria-hidden="true" />
              </button>

              {settingsOpen && (
                <div className="settings-popover" role="group" aria-label={t.nav.more}>
                  <div className="popover-row">
                    <span className="popover-label">{t.nav.language}</span>
                    <div className="seg">
                      <button
                        type="button"
                        aria-pressed={language === "it"}
                        aria-label="Italiano"
                        onClick={() => setLanguage("it")}
                      >
                        IT
                      </button>
                      <button
                        type="button"
                        aria-pressed={language === "en"}
                        aria-label="English"
                        onClick={() => setLanguage("en")}
                      >
                        EN
                      </button>
                    </div>
                  </div>
                  <div className="popover-row is-stack">
                    <span className="popover-label">{t.nav.theme}</span>
                    <div className="seg is-wide">
                      <button type="button" aria-pressed={themePref === "system"} onClick={() => applyTheme("system")}>
                        <FaDesktop aria-hidden="true" />
                        <span>{t.nav.themeSystem}</span>
                      </button>
                      <button type="button" aria-pressed={themePref === "light"} onClick={() => applyTheme("light")}>
                        <FaSun aria-hidden="true" />
                        <span>{t.nav.themeLight}</span>
                      </button>
                      <button type="button" aria-pressed={themePref === "dark"} onClick={() => applyTheme("dark")}>
                        <FaMoon aria-hidden="true" />
                        <span>{t.nav.themeDark}</span>
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <a className="header-cta" href="#contact" onClick={keepBar}>
              {t.nav.cta}
            </a>
          </div>
        </div>
      </header>

      <main id="main" className="page-width">
        {/* ---------- Hero Bento Grid ---------- */}
        <section id="home" className="hero-bento">
          <div className="bento-card hero-main" onPointerMove={handleSpotlightMove}>
            <div className="hero-top">
              <div className="availability-pill">
                <span className="live-dot-pulse" aria-hidden="true" />
                <span>{t.hero.badge}</span>
              </div>
              <h1>
                <span className="h1-line">{t.hero.headline[0]}</span>{" "}
                <span className="h1-line is-muted">{t.hero.headline[1]}</span>
              </h1>
              <p className="hero-description">{t.hero.description}</p>
            </div>

            <div className="hero-actions">
              <a className="btn-accent" href="#projects" onClick={keepBar}>
                <span>{t.hero.primaryCta}</span>
                <FaArrowDown aria-hidden="true" />
              </a>
              <button
                type="button"
                className={`btn-soft copy-btn${copied ? " is-copied" : ""}`}
                onClick={copyEmail}
              >
                {copied ? <FaCheck aria-hidden="true" /> : <FaCopy aria-hidden="true" />}
                <span>{copied ? t.hero.emailCopied : t.hero.copyEmail}</span>
              </button>
            </div>

            <ul className="hero-facts">
              <li className="hero-fact">
                <strong>{projectCatalog.length}</strong>
                <span>{t.hero.stats.liveProducts}</span>
              </li>
              {t.hero.focusItems.map((item) => (
                <li key={item.label} className="hero-fact">
                  <strong>{item.label}</strong>
                  <span>{item.value}</span>
                </li>
              ))}
            </ul>
          </div>

          {renderContact("hero-contact")}
        </section>

        {/* ---------- Projects Section ---------- */}
        <section id="projects" className="section">
          <div className="section-head" data-reveal>
            <div>
              <p className="eyebrow">{t.projects.eyebrow}</p>
              <h2>{t.projects.title}</h2>
            </div>
            <span className="filter-count" aria-live="polite">
              {countLabel}
            </span>
          </div>

          <div className="filter-bar" data-reveal>
            <div className="filter-chips" role="group" aria-label={t.projects.title}>
              {FILTER_KEYS.map((key) => {
                const pressed = !activeSkill && activeFilter === key;
                return (
                  <button
                    key={key}
                    type="button"
                    className={`filter-chip${pressed ? " is-active" : ""}`}
                    aria-pressed={pressed}
                    onClick={() => handleCategoryFilter(key)}
                  >
                    {t.projects.filters[key]}
                  </button>
                );
              })}
            </div>

            {activeSkill && (
              <button
                type="button"
                className="active-skill-pill"
                onClick={() => handleCategoryFilter("all")}
              >
                <span>
                  {t.skills.activeFilterPrefix}: <strong>{activeSkill}</strong>
                </span>
                <FaTimes aria-hidden="true" />
              </button>
            )}
          </div>

          {visibleProjects.length === 0 ? (
            <div className="bento-card empty-projects">
              <p>{t.projects.emptyState}</p>
              <button type="button" className="btn-soft" onClick={() => handleCategoryFilter("all")}>
                {t.projects.resetFilters}
              </button>
            </div>
          ) : (
            <>
              <div id="project-grid" className="project-grid">
                {visibleProjects.map((project, idx) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    t={t}
                    span={projectSpans[idx]}
                    isFlagship={Boolean(project.featured && idx === 0 && !activeSkill && activeFilter === "all")}
                    archOpen={archOpen}
                    onToggleArch={() => setArchOpen((open) => !open)}
                    onOpenDetails={openProjectDialog}
                    onTechClick={(tech) => handleSkillSelect(tech, false)}
                    activeSkill={activeSkill}
                  />
                ))}
              </div>

              {hiddenCount > 0 && (
                <div className="projects-expand-row">
                  <button
                    type="button"
                    className="btn-soft projects-toggle-btn"
                    aria-expanded={showAllProjects}
                    aria-controls="project-grid"
                    onClick={() => runViewTransition(() => setShowAllProjects((open) => !open))}
                  >
                    <span>
                      {showAllProjects
                        ? t.projects.showLess
                        : t.projects.showMore.replace("{count}", String(hiddenCount))}
                    </span>
                    <FaChevronDown className={showAllProjects ? "is-rotated" : ""} aria-hidden="true" />
                  </button>
                </div>
              )}
            </>
          )}
        </section>

        {/* ---------- Technical Stack (4-Track Bento Grid) ---------- */}
        <section id="skills" className="section">
          <div className="section-head" data-reveal>
            <div>
              <p className="eyebrow">{t.skills.eyebrow}</p>
              <h2>{t.skills.title}</h2>
              <p className="section-sub">{t.skills.subtitle}</p>
            </div>
          </div>

          <div className="stack-grid">
            {t.skills.groups.map((group, idx) => (
              <article
                key={group.id}
                className="bento-card stack-track"
                data-reveal
                style={{ "--reveal-delay": `${idx * 55}ms` }}
                onPointerMove={handleSpotlightMove}
              >
                <div className="stack-track-head">
                  <h3>{group.title}</h3>
                  <p>{group.summary}</p>
                </div>

                <ul className="skill-chips" aria-label={group.title}>
                  {group.core.map((item, i) => renderSkillPill(item, true, i))}
                  {group.secondary.map((item, i) => renderSkillPill(item, false, group.core.length + i))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        {/* ---------- Profile & Contact Row ---------- */}
        <section id="about" className="section bottom-stack">
          <div className="bento-card profile-card" data-reveal onPointerMove={handleSpotlightMove}>
            <div className="profile-col profile-lead">
              <p className="eyebrow">{t.about.eyebrow}</p>
              <h2>{t.about.title}</h2>
              <p className="profile-intro">{t.about.intro}</p>
            </div>

            <div className="profile-col education-block">
              <h3>{t.about.educationTitle}</h3>
              <ol className="timeline">
                {t.about.education.map((entry) => (
                  <li key={entry.degree}>
                    <strong>{entry.degree}</strong>
                    <span>{entry.detail}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="profile-col languages-block">
              <h3>{t.about.languagesTitle}</h3>
              <ul className="language-pills">
                {t.about.languages.map((lang) => (
                  <li key={lang.name}>
                    <strong>{lang.name}</strong>
                    <span>{lang.level}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {renderContact("contact-band", "contact")}
        </section>
      </main>

      <footer className="page-width site-footer">
        <p>
          © {new Date().getFullYear()} {t.hero.name}
        </p>
        <div className="footer-right">
          <button type="button" className="footer-cmd-hint" onClick={() => setCmdOpen(true)}>
            {t.footer.shortcutHint}
          </button>
          <a className="footer-top-link" href="#home" onClick={scrollToTop}>
            <span>{t.backToTop}</span>
            <FaArrowUp aria-hidden="true" />
          </a>
        </div>
      </footer>

      <div className="visually-hidden" aria-live="polite">
        {copied ? t.hero.emailCopied : ""}
      </div>

      {dialog && (
        <ProjectDialog
          projectId={dialog.id}
          projects={projectCatalog}
          t={t}
          closing={dialog.closing}
          onSelect={(id) => setDialog({ id, closing: false })}
          onClose={closeProjectDialog}
          onExited={onDialogExited}
        />
      )}

      <PhotoViewer
        open={photoState === "open"}
        visible={photoState !== "closed"}
        originRef={avatarRef}
        alt={t.hero.imageAlt}
        closeLabel={t.hero.closePhoto}
        onClose={closePhoto}
        onExited={() => setPhotoState("closed")}
      />

      <CommandPalette
        open={cmdOpen}
        onClose={() => {
          setCmdOpen(false);
          cmdTriggerRef.current?.focus({ preventScroll: true });
        }}
        actions={commandActions}
        t={t}
      />

      {showBackToTop && (
        <a href="#home" onClick={scrollToTop} className="back-to-top icon-btn" aria-label={t.backToTop}>
          <FaArrowUp aria-hidden="true" />
        </a>
      )}
    </div>
  );
}

export default App;
