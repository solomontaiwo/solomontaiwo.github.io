import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { FaDesktop, FaMoon, FaSearch, FaSun } from "react-icons/fa";
import { FiCode, FiLayout, FiDatabase, FiCloud } from "react-icons/fi";
import { useLanguage } from "./LanguageContext";
import { translations } from "./translations";
import "./App.css";

const projectCatalog = [
  {
    id: "miralia",
    kind: "product",
    sortDate: "2026-12-17",
    image: "/images/projects/miralia/miralia.webp",
    featureImage: "/images/projects/miralia/miralia-feature.webp",
    dark: true,
    link: "https://miralia-5p6.pages.dev/",
    hostLabel: "pages.dev",
    tech: ["React Native", "Expo", "TypeScript", "Supabase", "Cloudflare", "CI/CD"],
    featured: true,
  },
  {
    id: "goNoGo",
    kind: "experiment",
    sortDate: "2026-11-15",
    image: "/images/projects/go-no-go/go-no-go.webp",
    link: "https://gonogogame.space/en",
    hostLabel: "gonogogame.space",
    tech: ["Three.js", "Node.js", "PostgreSQL", "NASA GMAT", "Azure", "CI/CD"],
  },
  {
    id: "ducat",
    kind: "product",
    sortDate: "2026-11-01",
    image: "/images/projects/ducat/ducat.webp",
    tallImage: "/images/projects/ducat/ducat-tall.webp",
    link: "https://ducatapp.com/",
    hostLabel: "ducatapp.com",
    tech: ["React", "Capacitor", "Tauri", "Supabase", "Cloudflare", "CI/CD"],
  },
  {
    id: "seenary",
    kind: "product",
    sortDate: "2026-07-26",
    image: "/images/projects/seenary/seenary.webp",
    link: "https://main.d10eewmnsih3qy.amplifyapp.com/",
    hostLabel: "amplifyapp.com",
    tech: ["Next.js", "Java", "Spring", "AWS", "CI/CD"],
  },
  {
    id: "eventfinder",
    kind: "tool",
    sortDate: "2026-06-21",
    image: "/images/projects/eventfinder/eventfinder.webp",
    link: "https://event-planner-cuhua6hpb8bwc7ft.italynorth-01.azurewebsites.net/",
    hostLabel: "azurewebsites.net",
    tech: ["Next.js", "TypeScript", "API", "Azure", "CI/CD"],
  },
  {
    id: "isHormuzOpen",
    kind: "tool",
    sortDate: "2026-06-21",
    image: "/images/projects/is-hormuz-open/is-hormuz-open.webp",
    link: "https://is-hormuz-open.com/",
    hostLabel: "is-hormuz-open.com",
    tech: ["TypeScript", "Cloudflare", "Hono", "CI/CD"],
  },
  {
    id: "exobabel",
    kind: "experiment",
    sortDate: "2025-10-05",
    image: "/images/projects/exobabel/exobabel.webp",
    link: "https://witty-field-0719a7f03.2.azurestaticapps.net/",
    hostLabel: "azurestaticapps.net",
    tech: ["React", "Python", "TensorFlow", "ML", "Azure"],
  },
  {
    id: "securityQuiz",
    kind: "tool",
    sortDate: "2026-08-30",
    image: "/images/projects/security-quiz/security-quiz.svg",
    link: "https://information-security-quiz.pages.dev/",
    hostLabel: "pages.dev",
    tech: ["HTML", "CSS", "JavaScript", "PWA", "Cloudflare", "CI/CD"],
  },
];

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
  { id: "github", label: "GitHub", href: "https://github.com/solomontaiwo" },
  { id: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/in/solomon-taiwo" },
  { id: "instagram", label: "Instagram", href: "https://www.instagram.com/solomon.taiwo/" },
];

const reducedMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
let activeTransition = null;
/* Runs a DOM update inside a View Transition when the browser supports it, otherwise applies it at once. */
function viewTransition(kind, update, { prepare, after, ready, cleanup } = {}) {
  const root = document.documentElement;
  if (!document.startViewTransition || reducedMotion()) {
    update();
    return;
  }
  prepare?.();
  root.dataset.vt = kind;
  const transition = (activeTransition = document.startViewTransition(async () => {
    flushSync(update);
    await after?.();
  }));
  if (ready) transition.ready.then(ready, () => {});
  transition.finished.catch(() => {}).then(() => {
    cleanup?.();
    if (activeTransition === transition) {
      delete root.dataset.vt;
      activeTransition = null;
    }
  });
}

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
    <div
      className="cmd-overlay"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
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
const sections = ["projects", "skills", "about", "contact"];
const themes = { system: FaDesktop, light: FaSun, dark: FaMoon };
const kinds = ["product", "tool", "experiment"];
const matching = (skill, kind) =>
  projectCatalog.filter((p) => (!skill || projectMatchesSkill(p, skill)) && (!kind || p.kind === kind));

const themeNames = Object.keys(themes);

function Header({ t, language, toggleLanguage, theme, setTheme, active, onNav }) {
  const [open, setOpen] = useState(false);
  const menu = useRef(null);
  const nav = useRef(null);
  const themeIdx = Math.max(0, themeNames.indexOf(theme));
  const [firstName, ...restName] = t.hero.name.split(" ");
  const lastName = restName.join(" ");

  useLayoutEffect(() => {
    const list = nav.current;
    function place() {
      const link = list.querySelector("[aria-current]");
      if (!link) {
        delete list.dataset.on;
        return;
      }
      list.dataset.on = "";
      list.style.setProperty("--x", link.offsetLeft + "px");
      list.style.setProperty("--w", link.offsetWidth + "px");
    }
    place();
    const observer = new ResizeObserver(place);
    observer.observe(list);
    return () => observer.disconnect();
  }, [active, language]);
  useEffect(() => {
    if (!open) return;
    function dismiss(e) {
      if (e.key === "Escape") {
        setOpen(false);
        menu.current.focus();
      } else if (e.type === "pointerdown" && !e.target.closest("header")) setOpen(false);
    }
    document.addEventListener("keydown", dismiss);
    document.addEventListener("pointerdown", dismiss);
    return () => {
      document.removeEventListener("keydown", dismiss);
      document.removeEventListener("pointerdown", dismiss);
    };
  }, [open]);
  return (
    <header
      className={open ? "is-open" : undefined}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <div className="header-shell">
        <a
          className="brand"
          href="#home"
          aria-label={t.hero.name}
          onClick={() => {
            onNav("");
            setOpen(false);
          }}
        >
          <span className="brand-dot" aria-hidden="true" />
          <span className="brand-text">
            {firstName}
            {lastName && <span className="brand-last"> {lastName}</span>}
          </span>
        </a>

        <div className="header-panel" id="navigation">
          <div className="nav-track">
            <nav aria-label={t.nav.navigation} ref={nav}>
              <i className="ind" aria-hidden="true" />
              {sections.map((id) => (
                <a
                  key={id}
                  href={"#" + id}
                  aria-current={active === id ? "true" : undefined}
                  onClick={() => {
                    onNav(id);
                    setOpen(false);
                  }}
                >
                  {t.nav[id]}
                </a>
              ))}
            </nav>
          </div>

          <div className="header-tools">
            <div
              className="themes"
              role="radiogroup"
              aria-label={t.nav.theme}
              style={{ "--tidx": themeIdx }}
            >
              <i className="theme-thumb" aria-hidden="true" />
              {Object.entries(themes).map(([name, Icon]) => {
                const label = t.nav["theme" + name[0].toUpperCase() + name.slice(1)];
                return (
                  <label key={name} title={label}>
                    <input
                      type="radio"
                      name="theme"
                      value={name}
                      aria-label={label}
                      checked={theme === name}
                      onChange={(e) => {
                        const { clientX, clientY, detail } = e.nativeEvent;
                        const box = e.target.getBoundingClientRect();
                        setTheme(
                          name,
                          detail
                            ? { x: clientX, y: clientY }
                            : { x: box.left + box.width / 2, y: box.top + box.height / 2 },
                        );
                      }}
                    />
                    <Icon aria-hidden="true" />
                    <span className="theme-label">{label}</span>
                  </label>
                );
              })}
            </div>
            <button
              type="button"
              className="lang"
              aria-label={t.nav.languageLabel}
              onClick={toggleLanguage}
            >
              <span className="lang-short" aria-hidden="true">
                {language === "it" ? "EN" : "IT"}
              </span>
              <span className="lang-seg" aria-hidden="true">
                <span data-active={language === "it" ? "" : undefined}>IT</span>
                <span data-active={language === "en" ? "" : undefined}>EN</span>
              </span>
            </button>
          </div>
        </div>

        <div className="header-actions">
          <a
            className="pill"
            href="#contact"
            onClick={() => {
              onNav("contact");
              setOpen(false);
            }}
          >
            {t.nav.cta} ↗
          </a>
          <button
            ref={menu}
            type="button"
            className="menu"
            aria-label={t.nav.menu}
            aria-expanded={open}
            aria-controls="navigation"
            onClick={() => setOpen(!open)}
          >
            <span className="menu-lines" aria-hidden="true" />
          </button>
        </div>
      </div>
    </header>
  );
}

function projectImage(project, width) {
  return project.image.replace(/\.webp$/, "-" + width + ".webp");
}

const desktopQuery = window.matchMedia("(min-width: 1024px)");

const lowEnd = () => navigator.deviceMemory <= 2 || navigator.hardwareConcurrency <= 2;
const canMorph = () => !reducedMotion() && !lowEnd();
const dialogSizes = "(max-width: 760px) 90vw, 720px";
function imageProps(project, sizes) {
  return {
    src: project.image,
    srcSet: project.image.endsWith(".webp")
      ? projectImage(project, 720) + " 720w, " + project.image + " " + (project.id === "ducat" ? 1600 : 1440) + "w"
      : undefined,
    sizes,
  };
}

/* The sheet grows out of its card (and shrinks back into it): the real sheet is clipped to the card's box
   and scaled to its width, so nothing is cross-faded or stretched and the text never distorts. */
const grow = "cubic-bezier(0.2, 0.7, 0.2, 1)";
function cardShape(sheet, card) {
  if (!card) return null;
  const to = sheet.getBoundingClientRect();
  const from = card.getBoundingClientRect();
  if (!to.width || from.width < 40 || from.bottom < 0 || from.top > innerHeight) return null;
  const scale = from.width / to.width;
  const radius = parseFloat(getComputedStyle(card).borderTopLeftRadius) || 16;
  return {
    transform: "translate(" + (from.left - to.left) + "px," + (from.top - to.top) + "px) scale(" + scale + ")",
    clipPath:
      "inset(0px 0px " + Math.max(0, to.height - from.height / scale) + "px 0px round " + radius / scale + "px)",
  };
}
function playSheet(dialog, card, closing) {
  const sheet = dialog.querySelector(".sheet");
  const scrim = dialog.querySelector(".scrim");
  const start = cardShape(sheet, card);
  const open = { transform: "none", clipPath: "inset(-80px round 18px)" };
  const time = closing ? 320 : 520;
  const fill = closing ? "both" : "backwards";
  const fade = (node, from, to, options) => node.animate([{ opacity: from }, { opacity: to }], { fill, ...options });
  if (!start) {
    const out = [fade(sheet, closing ? 1 : 0, closing ? 0 : 1, { duration: 200 }), fade(scrim, closing ? 1 : 0, closing ? 0 : 1, { duration: 200 })];
    return out[0].finished;
  }
  const frames = closing ? [open, start] : [start, open];
  const moving = sheet.animate(frames, { duration: time, easing: closing ? "cubic-bezier(0.5, 0, 0.75, 0.2)" : grow, fill });
  fade(sheet, closing ? 1 : 0, closing ? 0 : 1, closing ? { duration: 120, delay: time - 120 } : { duration: 100 });
  fade(scrim, closing ? 1 : 0, closing ? 0 : 1, { duration: time * 0.8, delay: closing ? time * 0.2 : 0 });
  return moving.finished;
}

/* One tappable bar that invites people to open the live project. */
function LinkBar({ project, item }) {
  return (
    <a className="bar" href={project.link} target="_blank" rel="noopener noreferrer">
      <span className="u">
        <small>{item.cta}</small>
        <span>{item.action}</span>
      </span>
      <b aria-hidden="true">↗</b>
    </a>
  );
}

function ProjectDialog({ detail, t, close }) {
  const { project, morph, placeholder } = detail;
  const ref = useRef(null);
  const item = t.projects.items[project.id];
  const card = () => document.querySelector('.project-card[data-id="' + project.id + '"]');
  useLayoutEffect(() => {
    const dialog = ref.current;
    dialog.showModal();
    const image = dialog.querySelector(".media img");
    if (image.complete) image.classList.add("ready");
    if (morph) playSheet(dialog, card(), false);
  }, []);
  /* The sheet shrinks back into its card. */
  function requestClose() {
    const dialog = ref.current;
    if (!dialog.open || dialog.dataset.closing) return;
    dialog.dataset.closing = "1";
    if (!morph) {
      dialog.classList.add("leaving");
      setTimeout(() => dialog.close(), reducedMotion() ? 0 : 180);
      return;
    }
    playSheet(dialog, card(), true).then(() => dialog.close(), () => dialog.close());
  }
  return (
    <dialog
      ref={ref}
      className={"project-dialog" + (morph ? "" : " fade")}
      aria-labelledby="project-title"
      onClose={close}
      onCancel={(e) => {
        e.preventDefault();
        requestClose();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) requestClose();
      }}
    >
      <div className="scrim" onClick={requestClose} />
      <div className="sheet">
        <button className="close" aria-label={t.projects.close} onClick={requestClose}>
          ×
        </button>
        <div className="media" style={placeholder ? { backgroundImage: "url(" + placeholder + ")" } : undefined}>
          <img {...imageProps(project, dialogSizes)} alt="" onLoad={(e) => e.currentTarget.classList.add("ready")} />
        </div>
        <div className="dialog-body">
          <small>{t.projects.kindOne[project.kind]}</small>
          <h2 id="project-title">{item.title}</h2>
          <p>{item.description}</p>
          <LinkBar project={project} item={item} />
        </div>
      </div>
    </dialog>
  );
}

/* Pointer tilt, spotlight and image parallax for the desktop cards (mouse only). */
function tilt(e) {
  if (e.pointerType !== "mouse" || reducedMotion()) return;
  const card = e.currentTarget;
  const box = card.getBoundingClientRect();
  const x = (e.clientX - box.left) / box.width;
  const y = (e.clientY - box.top) / box.height;
  const max = box.width > 600 ? 2.5 : box.width > 350 ? 4 : 6;
  card.style.setProperty("--mx", x * 100 + "%");
  card.style.setProperty("--my", y * 100 + "%");
  card.style.setProperty("--px", ((x - 0.5) * 2).toFixed(3));
  card.style.setProperty("--py", ((y - 0.5) * 2).toFixed(3));
  card.style.setProperty("--ry", ((x - 0.5) * 2 * max).toFixed(2) + "deg");
  card.style.setProperty("--rx", (-(y - 0.5) * 2 * max).toFixed(2) + "deg");
}
function untilt(e) {
  const card = e.currentTarget;
  for (const name of ["--rx", "--ry", "--px", "--py"]) card.style.setProperty(name, name[1] === "r" ? "0deg" : "0");
}

/* Narrow the list by kind of work, or show which projects use a technology picked in the skills section. */
function Groups({ t, skill, kind, apply, className }) {
  return (
    <div className={className} data-rv="" role="group" aria-label={t.projects.group}>
      {["", ...kinds].map((k) => (
        <button key={k} aria-pressed={!skill && kind === k} onClick={() => apply("", k)}>
          {t.projects.filters[k || "all"]}
        </button>
      ))}
      {skill && (
        <button className="tech-chip" aria-label={t.projects.clearTech} onClick={() => apply("", "")}>
          {t.projects.usedWith.replace("{tech}", skill)} <span aria-hidden="true">×</span>
        </button>
      )}
    </div>
  );
}

function DesktopProjects({ t, skill, kind, apply, open }) {
  const projects = matching(skill, kind);
  const filtered = skill || kind;
  return (
    <section id="projects" tabIndex={-1}>
      <div className="row">
        <h2 data-rv="">
          {t.nav.projects}
          <sup className="count">
            <span key={projects.length}>{String(projects.length).padStart(2, "0")}</span>
          </sup>
        </h2>
        <Groups {...{ t, skill, kind, apply }} className="kind-filters rv" />
      </div>
      <div className={"project-grid" + (filtered ? " filtered" : "")} data-rv="">
        {projects.map((p, i) => {
          const text = t.projects.items[p.id];
          const shape = filtered ? "compact" : p.featured ? "feature" : i < 3 ? "side" : "compact";
          const src =
            shape === "feature"
              ? p.featureImage || p.image
              : shape === "side" && p.tallImage
                ? p.tallImage
                : projectImage(p, 720);
          return (
            <button
              className={"project-card rv " + shape + (shape === "feature" && p.dark ? " dark" : "")}
              key={p.id}
              data-id={p.id}
              style={{ "--i": i }}
              onPointerMove={tilt}
              onPointerLeave={untilt}
              onClick={(e) => open(p, e.currentTarget)}
            >
              <span className="visual">
                <img src={src} alt="" loading={shape === "compact" ? "lazy" : "eager"} />
              </span>
              <span className="card-text">
                <strong>{text.shortTitle || text.title}</strong>
                <span className="brief">{text.desktopBrief || text.brief}</span>
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}

function Slide({ project, item, t, offset, current }) {
  const image = (
    <img
      {...imageProps(project, "(max-width:1280px) 90vw,1152px")}
      alt=""
      draggable={false}
      fetchPriority={current ? "high" : undefined}
    />
  );
  return (
    <div
      className={"stage" + (project.dark ? " dark" : "") + (current ? " current" : "")}
      style={{ "--o": offset }}
      aria-hidden={current ? undefined : true}
      inert={current ? undefined : ""}
    >
      <div className="shot">
        {project.featureImage ? (
          <picture>
            <source media="(min-width: 601px)" srcSet={project.featureImage} />
            {image}
          </picture>
        ) : (
          image
        )}
      </div>
      <small>{t.projects.kindOne[project.kind]}</small>
      <h3 className={item.title.length > 12 ? "long" : ""}>{item.title}</h3>
      <p>{item.brief}</p>
      <LinkBar project={project} item={item} />
    </div>
  );
}

function Projects({ t, skill, kind, apply, selected, select }) {
  const projects = matching(skill, kind);
  const project = projects.find((p) => p.id === selected) || projects[0];
  const index = projects.indexOf(project);
  const item = t.projects.items[project.id];
  const count = projects.length;
  const deck = useRef(null);
  const gesture = useRef(null);
  const settle = useRef(0);
  const rail = useRef(null);
  const around = (delta) => projects[(index + delta + count) % count];
  useEffect(() => {
    const container = rail.current;
    const active = container.querySelector("[aria-pressed=true]");
    const x = active.offsetLeft;
    if (x < container.scrollLeft || x + active.offsetWidth > container.scrollLeft + container.clientWidth)
      container.scrollLeft = x - (container.clientWidth - active.offsetWidth) / 2;
  }, [project.id, skill, kind]);
  useEffect(() => () => clearTimeout(settle.current), []);
  function moving() {
    deck.current.classList.add("moving");
    clearTimeout(settle.current);
    settle.current = setTimeout(() => deck.current?.classList.remove("moving"), 750);
  }
  /* The deck grows or shrinks to the new card instead of jumping. */
  function resize(change) {
    const el = deck.current;
    const from = el.offsetHeight;
    change();
    const to = el.offsetHeight;
    clearTimeout(el.tween);
    if (reducedMotion() || Math.abs(from - to) < 2) return;
    el.classList.add("tween");
    el.style.transition = "none";
    el.style.height = from + "px";
    void el.offsetHeight;
    el.style.transition = "height 0.5s cubic-bezier(0.2, 0.7, 0.2, 1)";
    el.style.height = to + "px";
    el.tween = setTimeout(() => {
      el.classList.remove("tween");
      el.style.transition = el.style.height = "";
    }, 520);
  }
  /* With only two projects the other card waits on the side it will arrive from. */
  function commit(delta, dragged) {
    const el = deck.current;
    if (count === 2) {
      if (!dragged) {
        el.classList.add("drag");
        el.style.setProperty("--side", delta);
        void el.offsetWidth;
        el.classList.remove("drag");
      }
      el.style.setProperty("--side", -delta);
    }
    moving();
    resize(() => flushSync(() => select(around(delta).id)));
  }
  function jump(id) {
    moving();
    resize(() => flushSync(() => select(id)));
  }
  function down(e) {
    if (count < 2 || !e.isPrimary || (e.pointerType === "mouse" && e.button !== 0) || e.target.closest("a")) return;
    gesture.current = { id: e.pointerId, x: e.clientX, y: e.clientY, dx: 0, speed: 0, at: e.timeStamp, locked: false };
  }
  function move(e) {
    const g = gesture.current;
    if (g?.id !== e.pointerId) return;
    const el = deck.current;
    const dx = e.clientX - g.x;
    if (!g.locked) {
      if (Math.abs(dx) < 6 || Math.abs(dx) < Math.abs(e.clientY - g.y)) return;
      g.locked = true;
      el.setPointerCapture(e.pointerId);
      el.classList.add("drag");
      clearTimeout(settle.current);
      el.classList.add("moving");
    }
    const width = el.clientWidth;
    const next = Math.max(-width, Math.min(width, dx));
    if (e.timeStamp > g.at) g.speed = (next - g.dx) / (e.timeStamp - g.at);
    g.dx = next;
    g.at = e.timeStamp;
    if (count === 2) el.style.setProperty("--side", next < 0 ? 1 : -1);
    el.style.setProperty("--dx", next + "px");
  }
  function release(e, cancelled) {
    const g = gesture.current;
    if (g?.id !== e.pointerId) return;
    gesture.current = null;
    if (!g.locked) return;
    const el = deck.current;
    const far = Math.abs(g.dx) > Math.min(el.clientWidth * 0.22, 64);
    const flick = Math.abs(g.speed) > 0.45 && Math.abs(g.dx) > 24 && Math.sign(g.speed) === Math.sign(g.dx);
    el.classList.remove("drag");
    el.style.setProperty("--dx", "0px");
    if (!cancelled && (far || flick)) {
      commit(g.dx < 0 ? 1 : -1, true);
    } else moving();
  }
  const slides = (
    count === 1
      ? [[project, 0]]
      : count === 2
        ? [[project, 0], [around(1), "var(--side)"]]
        : [[around(-1), -1], [project, 0], [around(1), 1]]
  ).sort((a, b) => projects.indexOf(a[0]) - projects.indexOf(b[0]));
  return (
    <section id="projects" tabIndex={-1}>
      <div className="row">
        <h2 data-rv="">{t.nav.projects}</h2>
        <div className="controls rv" data-rv="">
          <small>
            {String(index + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
          </small>
          <button
            aria-label={t.projects.previous}
            disabled={count === 1}
            onClick={() => commit(-1, false)}
          >
            ←
          </button>
          <button aria-label={t.projects.next} disabled={count === 1} onClick={() => commit(1, false)}>
            →
          </button>
        </div>
      </div>
      <Groups {...{ t, skill, kind, apply }} className="pills rv" />
      <div
        className="deck rv"
        data-rv=""
        ref={deck}
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={(e) => release(e, false)}
        onPointerCancel={(e) => release(e, true)}
      >
        {slides.map(([p, offset]) => (
          <Slide
            key={p.id}
            project={p}
            item={t.projects.items[p.id]}
            t={t}
            offset={offset}
            current={p === project}
          />
        ))}
      </div>
      <div className="sr" aria-live="polite">
        {item.title}
      </div>
      <div className="choices rv" data-rv="" ref={rail}>
        {projects.map((p) => {
          const text = t.projects.items[p.id];
          return (
            <button key={p.id} aria-pressed={p.id === project.id} onClick={() => jump(p.id)}>
              <img src={projectImage(p, 180)} alt="" loading="lazy" decoding="async" />
              {text.shortTitle || text.title}
            </button>
          );
        })}
      </div>
    </section>
  );
}

const skillIcons = { backend: FiCode, frontend: FiLayout, dataAi: FiDatabase, cloud: FiCloud };
function Skills({ t, filter, desktop }) {
  function tags(names) {
    return (
      <div className="tags">
        {names.map((k) => {
          const count = matching(k).length;
          return count ? (
            <button key={k} onClick={() => filter(k)}>
              {k}
              {!desktop && " (" + count + ")"} ↗
            </button>
          ) : (
            <span key={k}>{k}</span>
          );
        })}
      </div>
    );
  }
  return (
    <section id="skills" tabIndex={-1}>
      <h2 data-rv="">{t.skills.title}</h2>
      {!desktop && <p>{t.skills.subtitle}</p>}
      {t.skills.groups.map((group, i) => {
        const Icon = skillIcons[group.id];
        if (desktop)
          return (
            <div className="skill-column rv" data-rv="" style={{ "--i": i }} key={group.id}>
              <Icon aria-hidden="true" />
              <h3>{group.title}</h3>
              {tags(group.core)}
              <details>
                <summary>{t.skills.more}</summary>
                {tags(group.secondary)}
              </details>
            </div>
          );
        return (
          <details className="rv" data-rv="" key={group.id}>
            <summary>
              <small>0{i + 1}</small>
              <span>
                {group.title}
                <b>{group.core.join(" · ")}</b>
              </span>
            </summary>
            <p>{group.summary}</p>
            {tags([...group.core, ...group.secondary])}
          </details>
        );
      })}
    </section>
  );
}
function go(id) {
  const target = document.getElementById(id);
  target.focus({ preventScroll: true });
  target.scrollIntoView();
}

export default function App() {
  const { language, setLanguage } = useLanguage();
  const t = translations[language];
  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem("theme");
      if (saved === "light" || saved === "dark") return saved;
    } catch {}
    return "system";
  });
  const [desktop, setDesktop] = useState(desktopQuery.matches);
  const [detail, setDetail] = useState(null);
  useEffect(() => {
    function resize() {
      setDesktop(desktopQuery.matches);
      if (!desktopQuery.matches) setDetail(null);
    }
    desktopQuery.addEventListener("change", resize);
    return () => desktopQuery.removeEventListener("change", resize);
  }, []);
  /* Warm the detail pictures in idle time so opening a project never shows an empty image. */
  useEffect(() => {
    if (!desktop || navigator.connection?.saveData) return;
    const idle = window.requestIdleCallback || ((fn) => setTimeout(fn, 600));
    const handles = projectCatalog.map((p, i) =>
      idle(() => {
        const image = new Image();
        const { src, srcSet, sizes } = imageProps(p, dialogSizes);
        image.sizes = sizes;
        if (srcSet) image.srcset = srcSet;
        image.src = src;
      }, { timeout: 4000 + i * 300 }),
    );
    return () => handles.forEach((h) => (window.cancelIdleCallback || clearTimeout)(h));
  }, [desktop]);
  /* On desktop the card grows into the detail sheet. */
  function openProject(project, card) {
    select(project.id);
    if (!desktop) return;
    setDetail({ project, morph: !!card && canMorph(), placeholder: card?.querySelector("img")?.currentSrc });
  }
  const [selected, select] = useState(projectCatalog[0].id);
  const [skill, setSkill] = useState("");
  const [kind, setKind] = useState("");
  const [cmdOpen, setCmdOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [active, setActive] = useState("");
  const timer = useRef(null);
  const forced = useRef("");
  useEffect(() => {
    const media = matchMedia("(prefers-color-scheme: dark)");
    function sync() {
      document.documentElement.dataset.theme =
        theme === "system" ? (media.matches ? "dark" : "light") : theme;
    }
    sync();
    try {
      if (theme === "system") localStorage.removeItem("theme");
      else localStorage.setItem("theme", theme);
    } catch {}
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, [theme]);
  useEffect(() => {
    function shortcut(e) {
      if (
        !document.querySelector("dialog[open]") &&
        (e.ctrlKey || e.metaKey) &&
        e.key.toLowerCase() === "k"
      ) {
        e.preventDefault();
        setCmdOpen((v) => !v);
      }
    }
    window.addEventListener("keydown", shortcut);
    return () => {
      window.removeEventListener("keydown", shortcut);
      clearTimeout(timer.current);
    };
  }, []);
  function choose(id) {
    forced.current = id;
    setActive(id);
  }
  /* Scroll progress, header state and the section currently in view. */
  useEffect(() => {
    const root = document.documentElement;
    let frame = 0;
    let lastY = scrollY;
    function update() {
      frame = 0;
      const max = root.scrollHeight - innerHeight;
      root.style.setProperty("--p", max > 0 ? Math.min(1, scrollY / max).toFixed(4) : "0");
      if (scrollY > 8) root.dataset.scrolled = "";
      else delete root.dataset.scrolled;
      /* On small screens the header slides away going down and returns going up. */
      const delta = scrollY - lastY;
      const header = document.querySelector("header");
      if (Math.abs(delta) > 6) {
        lastY = scrollY;
        const busy = header.contains(document.activeElement) || header.querySelector("[aria-expanded=true]");
        if (scrollY < 120 || delta < 0 || busy) delete root.dataset.hide;
        else root.dataset.hide = "";
      }
      if (forced.current) return setActive(forced.current);
      const tops = sections.map((id) => [id, document.getElementById(id)?.getBoundingClientRect().top ?? Infinity]);
      const reached =
        scrollY < 80
          ? []
          : scrollY >= max - 4
            ? tops.filter(([, top]) => top < innerHeight - 40)
            : tops.filter(([, top]) => top <= innerHeight * 0.35);
      const best = Math.max(...reached.map(([, top]) => top));
      const tied = reached.filter(([, top]) => Math.abs(top - best) < 6).map(([id]) => id);
      setActive(tied[0] ?? "");
    }
    const request = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    /* A section picked from the menu stays highlighted until the visitor scrolls by themselves. */
    const release = () => {
      if (forced.current) {
        forced.current = "";
        request();
      }
    };
    const own = ["wheel", "touchmove", "keydown", "pointerdown"];
    update();
    addEventListener("scroll", request, { passive: true });
    addEventListener("resize", request);
    own.forEach((type) => addEventListener(type, release, { passive: true }));
    return () => {
      removeEventListener("scroll", request);
      removeEventListener("resize", request);
      own.forEach((type) => removeEventListener(type, release));
      cancelAnimationFrame(frame);
    };
  }, []);
  /* Elements marked with data-rv fade in the first time they scroll into view. */
  const reveal = useRef(null);
  useEffect(() => {
    reveal.current ??= new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.dataset.in = "";
          reveal.current.unobserve(entry.target);
        }),
      { rootMargin: "0px 0px -6% 0px" },
    );
  }, []);
  useEffect(() => {
    document.querySelectorAll("[data-rv]:not([data-in])").forEach((node) => reveal.current?.observe(node));
  });
  /* The new theme grows as a circle from the control that was used. */
  function changeTheme(name, point) {
    const root = document.documentElement;
    const resolved =
      name === "system" ? (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light") : name;
    if (name === theme) return;
    if (resolved === root.dataset.theme) {
      setTheme(name);
      return;
    }
    const x = point?.x ?? innerWidth / 2;
    const y = point?.y ?? innerHeight / 2;
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    viewTransition(
      "theme",
      () => {
        root.dataset.theme = resolved;
        setTheme(name);
      },
      {
        ready: () =>
          root.animate(
            { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
            { duration: 650, easing: "cubic-bezier(.2,.7,.2,1)", pseudoElement: "::view-transition-new(root)" },
          ),
      },
    );
  }
  /* Picks a kind of work or a technology; on desktop the cards morph into the new layout. */
  function apply(nextSkill, nextKind, animate = true) {
    const update = () => {
      setSkill(nextSkill);
      setKind(nextKind);
      const results = matching(nextSkill, nextKind);
      if (!results.some((p) => p.id === selected)) select(results[0].id);
    };
    /* Cards and everything below them get names so they glide to their new position. */
    const names = new Map([
      ["#skills", "skills"],
      [".pair", "pair"],
      ["footer", "footer"],
      ["#projects sup", "count"],
    ]);
    const mark = () => {
      document.querySelectorAll(".project-card").forEach((card) => {
        card.style.viewTransitionName = "card-" + card.dataset.id;
      });
      names.forEach((name, selector) => {
        document.querySelector(selector).style.viewTransitionName = name;
      });
    };
    if (!animate || !desktop || (nextSkill === skill && nextKind === kind) || !document.querySelector(".project-grid")) update();
    else
      viewTransition("filter", update, {
        prepare: mark,
        after: mark,
        cleanup: () =>
          document
            .querySelectorAll(".project-card, " + [...names.keys()].join(", "))
            .forEach((node) => (node.style.viewTransitionName = "")),
      });
  }
  const toggleLanguage = () => setLanguage(language === "it" ? "en" : "it");
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(t.contact.emailValue);
      setCopied(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 2200);
    } catch {
      window.prompt(t.contact.copyCta, t.contact.emailValue);
    }
  }
  const actions = [
    { id: "copy", label: t.command.items.copyEmail, group: t.command.groups.actions, run: copyEmail },
    {
      id: "theme",
      label: t.command.items.toggleTheme,
      group: t.command.groups.actions,
      run: () => changeTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark"),
    },
    {
      id: "language",
      label: t.command.items.toggleLanguage,
      group: t.command.groups.actions,
      run: toggleLanguage,
    },
    ...sections.map((id) => ({
      id,
      label: t.nav[id],
      group: t.command.groups.navigation,
      run: () => {
        choose(id);
        go(id);
      },
    })),
    ...projectCatalog.map((p) => ({
      id: p.id,
      label: t.projects.items[p.id].title,
      keywords: p.tech.join(" "),
      group: t.command.groups.projects,
      run: () => {
        setSkill("");
        setKind("");
        openProject(p);
        go("projects");
      },
    })),
  ];
  return (
    <div id="home">
      <a href="#main" className="skip">
        {t.nav.skip}
      </a>
      <Header
        {...{ t, language, toggleLanguage, theme, active }}
        setTheme={changeTheme}
        onNav={choose}
      />
      <main id="main">
        <div className="hero">
          <small>Full stack engineer</small>
          <span className="available">{t.hero.badge}</span>
          <h1 aria-label={t.hero.name}>
            {t.hero.name.split(" ").map((word, w, words) => (
              <React.Fragment key={w}>
                <span className="word" aria-hidden="true">
                  {[...word].map((letter, i) => (
                    <span
                      className="mask"
                      key={i}
                      style={{ "--i": words.slice(0, w).join(" ").length + (w ? 1 : 0) + i }}
                    >
                      <span className="letter">{letter}</span>
                    </span>
                  ))}
                </span>
                {w < words.length - 1 && " "}
              </React.Fragment>
            ))}
          </h1>
          <p>{t.hero.description}</p>
          <a className="link" href="#projects">
            {t.hero.primaryCta}　↓
          </a>
        </div>
        {desktop ? (
          <DesktopProjects {...{ t, skill, kind, apply }} open={openProject} />
        ) : (
          <Projects {...{ t, skill, kind, apply, selected, select }} />
        )}
        {detail && <ProjectDialog detail={detail} t={t} close={() => setDetail(null)} />}
        <Skills
          desktop={desktop}
          t={t}
          filter={(k) => {
            apply(k, "", false);
            go("projects");
          }}
        />
        <div className="pair">
          <section id="about" tabIndex={-1}>
            <h2 data-rv="">{t.nav.about}</h2>
            {desktop && <h3>{t.about.title}</h3>}
            <p>{t.about.intro}</p>
            <small>{t.about.educationTitle}</small>
            <div className="education">
              {t.about.education.map((entry) => (
                <div className="rv" data-rv="" style={{ "--i": t.about.education.indexOf(entry) }} key={entry.degree}>
                  <strong>{entry.degree}</strong>
                  <p>{entry.detail}</p>
                </div>
              ))}
            </div>
          </section>
          <section id="contact" tabIndex={-1}>
            <small>{t.nav.contact}</small>
            <h2 data-rv="">{desktop ? t.nav.contact : t.contact.closingTitle}</h2>
            {desktop && <h3>{t.contact.closingTitle}</h3>}
            {desktop && <p>{t.contact.closingSubtitle}</p>}
            <a className="email" href={"mailto:" + t.contact.emailValue}>
              {t.contact.emailValue} ↗
            </a>
            <div className="social rv" data-rv="">
              {socialLinks.map((link) => (
                <a key={link.id} href={link.href} target="_blank" rel="noopener noreferrer">
                  {link.label} ↗
                </a>
              ))}
              <button className="copy-btn" onClick={copyEmail} aria-live="polite">
                {copied ? t.contact.copiedCta : t.contact.copyCta}
              </button>
            </div>
          </section>
        </div>
      </main>
      <footer>
        <span>{t.hero.name}</span>
        <button
          className="cmd-trigger"
          onClick={() => setCmdOpen(true)}
          title={t.footer.shortcutHint}
          aria-label={t.command.title}
        >
          <FaSearch />
          <span>{t.command.title} ⌘K</span>
        </button>
        <a href="#home">{t.backToTop} ↑</a>
      </footer>
      <CommandPalette open={cmdOpen} onClose={() => setCmdOpen(false)} actions={actions} t={t} />
    </div>
  );
}
