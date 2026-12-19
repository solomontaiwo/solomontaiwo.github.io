import React, { useLayoutEffect, useState } from "react";
import { useLanguage } from "./LanguageContext";
import { translations } from "./translations";
import { changePreference, moveGlow, useReveals } from "./motion";
import "./App.css";

const projectCatalog = [
  {
    id: "miralia",
    image: "/images/projects/miralia/miralia.webp",
    link: "https://miralia-5p6.pages.dev/",
    tech: [
      "React Native",
      "Expo",
      "TypeScript",
      "Supabase",
      "Cloudflare",
      "CI/CD",
    ],
  },
  {
    id: "ducat",
    image: "/images/projects/ducat/ducat.webp",
    link: "https://ducatapp.com/",
    tech: ["React", "Capacitor", "Tauri", "Supabase", "Cloudflare", "CI/CD"],
  },
  {
    id: "goNoGo",
    image: "/images/projects/go-no-go/go-no-go.webp",
    link: "https://gonogogame.space/en",
    tech: ["Three.js", "Node.js", "PostgreSQL", "NASA GMAT", "Azure", "CI/CD"],
  },
  {
    id: "seenary",
    image: "/images/projects/seenary/seenary.webp",
    link: "https://main.d10eewmnsih3qy.amplifyapp.com/",
    tech: ["Next.js", "Java", "Spring", "AWS", "CI/CD"],
  },
  {
    id: "eventfinder",
    image: "/images/projects/eventfinder/eventfinder.webp",
    link: "https://event-planner-cuhua6hpb8bwc7ft.italynorth-01.azurewebsites.net/",
    tech: ["Next.js", "TypeScript", "API", "Azure", "CI/CD"],
  },
  {
    id: "isHormuzOpen",
    image: "/images/projects/is-hormuz-open/is-hormuz-open.webp",
    link: "https://is-hormuz-open.com/",
    tech: ["TypeScript", "Cloudflare", "Hono", "CI/CD"],
  },
  {
    id: "exobabel",
    image: "/images/projects/exobabel/exobabel.webp",
    link: "https://witty-field-0719a7f03.2.azurestaticapps.net/",
    tech: ["React", "Python", "TensorFlow", "ML", "Azure"],
  },
  {
    id: "securityQuiz",
    image: "/images/projects/security-quiz/security-quiz.svg",
    link: "https://information-security-quiz.pages.dev/",
    tech: ["HTML", "CSS", "JavaScript", "PWA", "Cloudflare", "CI/CD"],
  },
];

const socialLinks = [
  { id: "github", label: "GitHub", href: "https://github.com/solomontaiwo" },
  {
    id: "linkedin",
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/solomon-taiwo",
  },
];
function projectImage(project, width) {
  return project.image.replace(/\.webp$/, "-" + width + ".webp");
}
function imageProps(project, sizes) {
  return {
    src: project.image,
    srcSet: project.image.endsWith(".webp")
      ? projectImage(project, 720) +
        " 720w, " +
        project.image +
        " " +
        (project.id === "ducat" ? 1600 : 1440) +
        "w"
      : undefined,
    sizes,
  };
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
  useLayoutEffect(() => {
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
  const [all, setAll] = useState(false);
  useReveals(all);
  const email = t.email;
  return (
    <>
      <a className="skip" href="#main">
        {t.nav.skip}
      </a>
      <header>
        <nav>
          <a href="#projects">{t.nav.projects}</a>
          <a href="#skills">{t.skillsTitle}</a>
        </nav>
        <a href={"mailto:" + email}>{t.write}</a>
        <div role="group" aria-label={t.nav.language}>
          {["it", "en"].map((lang) => (
            <button
              key={lang}
              lang={lang}
              aria-pressed={lang === language}
              onClick={() => {
                changePreference(
                  () => setLanguage(lang),
                  null,
                  language === lang,
                );
              }}
            >
              {lang.toUpperCase()}
            </button>
          ))}
        </div>
        <label title={t.nav.theme}>
          <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
            <circle
              cx="10"
              cy="10"
              r="8"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            />
            <path d="M10 2a8 8 0 0 0 0 16Z" fill="currentColor" />
          </svg>
          <select
            aria-label={t.nav.theme}
            value={theme}
            onChange={(event) => {
              const { value } = event.currentTarget;
              const resolved =
                value === "system"
                  ? matchMedia("(prefers-color-scheme: dark)").matches
                    ? "dark"
                    : "light"
                  : value;
              changePreference(
                () => setTheme(value),
                event.currentTarget,
                resolved === document.documentElement.dataset.theme,
              );
            }}
          >
            <option value="system">{t.nav.themeSystem}</option>
            <option value="light">{t.nav.themeLight}</option>
            <option value="dark">{t.nav.themeDark}</option>
          </select>
        </label>
      </header>
      <main id="main">
        <div className="intro">
          <div>
            <p className="role">Software Engineer</p>
            <h1>
              <span>
                Solomon <em>Taiwo</em>
              </span>
            </h1>
            <p className="bio">{t.bio}</p>
          </div>
          <section id="education">
            <h2>{t.educationTitle}</h2>
            {t.education.map(({ degree, detail }) => (
              <div key={degree}>
                <strong>{degree}</strong>
                <p>{detail}</p>
              </div>
            ))}
          </section>
        </div>
        <section id="projects" aria-labelledby="heading">
          <div className="toolbar">
            <h2 id="heading">{all ? t.nav.projects : t.selected}</h2>
            <button
              aria-controls="gallery"
              aria-expanded={all}
              onClick={() => setAll(!all)}
            >
              {all ? t.less : t.all + " " + projectCatalog.length}
            </button>
          </div>
          <div id="gallery">
            {projectCatalog
              .slice(0, all ? projectCatalog.length : 3)
              .map((project, i) => {
                const item = t.items[project.id];
                return (
                  <article key={project.id}>
                    <a href={project.link} target="_blank" rel="noopener noreferrer">
                      <span className="preview" onPointerMove={moveGlow}>
                        <img
                          {...imageProps(
                            project,
                            "(max-width: 620px) 90vw, (max-width: 959px) 44vw, (min-width: 1400px) 400px, 30vw",
                          )}
                          alt=""
                          loading={i ? "lazy" : "eager"}
                        />
                      </span>
                      <h3>
                        <span>{item.title}</span>
                      </h3>
                    </a>
                    <p>{item.desktopBrief}</p>
                    <details>
                      <summary>{t.details}</summary>
                      <p>{item.description}</p>
                      <p>{project.tech.join(" · ")}</p>
                    </details>
                  </article>
                );
              })}
          </div>
        </section>
        <section id="skills">
          <h2>{t.skillsTitle}</h2>
          <div className="areas">
            {t.groups.map((group) => (
              <div key={group.title}>
                <h3>{group.title}</h3>
                <p>{group.core.join(" · ")}</p>
                <details>
                  <summary>{t.more}</summary>
                  <p>{group.secondary.join(" · ")}</p>
                </details>
              </div>
            ))}
          </div>
        </section>
      </main>
      <footer id="contact">
        <a href={"mailto:" + email}>{email}</a>
        <div>
          {socialLinks.map((link) => (
            <a key={link.id} href={link.href}>
              {link.label}
            </a>
          ))}
        </div>
      </footer>
    </>
  );
}
