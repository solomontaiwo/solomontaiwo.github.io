export const translations = {
  it: {
    nav: {
      skip: "Vai al contenuto",
      menu: "Apri o chiudi menu",
      navigation: "Navigazione principale",
      languageLabel: "Switch to English",
      about: "Profilo",
      skills: "Competenze",
      projects: "Progetti",
      contact: "Contatti",
      goToContact: "Vai ai contatti",
      cta: "Parliamone",
      langSwitch: "EN",
      themeToggle: "Cambia tema",
      home: "Home",
      more: "Impostazioni",
      language: "Lingua",
      theme: "Tema",
      themeSystem: "Auto",
      themeLight: "Chiaro",
      themeDark: "Scuro",
      quickActions: "Azioni rapide",
    },
    hero: {
      badge: "Remote-first · Disponibile per nuovi progetti",
      headline: ["Backend solido.", "Interfacce curate."],
      name: "Solomon Taiwo",
      role: "Software Engineer · Full Stack",
      description:
        "Progetto e sviluppo applicazioni complete: servizi in Java e Spring Boot, interfacce veloci in React e TypeScript, dalla prima analisi fino al deploy in produzione.",
      primaryCta: "Esplora i progetti",
      copyEmail: "Copia email",
      emailCopied: "Email copiata",
      imageAlt: "Ritratto professionale di Solomon Taiwo",
      openPhoto: "Apri la foto",
      closePhoto: "Chiudi la foto",
      stats: {
        liveProducts: "Prodotti live",
        nasaApps: "NASA Space Apps",
      },
      methodEyebrow: "Come lavoro",
      methodSteps: [
        "Analisi obiettivi, requisiti e vincoli",
        "Build incrementale full-stack",
        "Quality check, tuning e CI/CD",
      ],
    },
    about: {
      eyebrow: "Profilo",
      title: "Dal problema al prodotto.",
      intro:
        "Unisco rigore ingegneristico e pragmatismo per trasformare requisiti complessi in prodotti digitali veloci, affidabili e facili da evolvere nel tempo.",
      educationTitle: "Percorso & formazione",
      timeline: [
        "Esperienza su web app, progetti data-driven e implementazioni orientate a utenti reali.",
        "Magistrale in Computer Engineering (AI e Data Analysis) - Politecnico di Torino.",
        "Laurea in Informatica - Università degli Studi di Ferrara.",
      ],
    },
    skills: {
      eyebrow: "Competenze",
      title: "Stack tecnico",
      hint: "Clicca una tecnologia evidenziata per filtrare i progetti in cui la uso.",
      activeFilterPrefix: "Filtro attivo",
      clearFilter: "Rimuovi filtro",
      groups: [
        {
          id: "engineering",
          title: "Software Engineering",
          items: ["Java", "Spring Boot", "TypeScript", "JavaScript", "React", "Angular", "Next.js", "Node.js", "REST API", "Microservices", "Rust"],
        },
        {
          id: "data",
          title: "Data & AI",
          items: ["Python", "SQL", "PostgreSQL", "SQL Server", "MongoDB", "Machine Learning", "TensorFlow", "Data Analysis"],
        },
        {
          id: "delivery",
          title: "Cloud & Delivery",
          items: ["Git/GitHub", "CI/CD", "Azure", "Azure DevOps", "AWS", "Cloudflare", "Docker", "Agile/Scrum"],
        },
      ],
    },
    projects: {
      eyebrow: "Showcase",
      title: "Progetti selezionati",
      featured: "In evidenza · NASA Space Apps 2026",
      viewProject: "Apri progetto",
      openShort: "Apri",
      detailsCta: "Dettagli & architettura",
      showArch: "Vedi architettura & scelte",
      hideArch: "Nascondi architettura",
      archLabels: {
        challenge: "Sfida",
        architecture: "Architettura",
        outcome: "Impatto",
      },
      close: "Chiudi",
      previous: "Progetto precedente",
      next: "Progetto successivo",
      countSingle: "1 progetto visibile",
      countPlural: "{count} progetti visibili",
      emptyState: "Nessun progetto corrisponde al filtro selezionato.",
      resetFilters: "Mostra tutti i progetti",
      filters: {
        all: "Tutti",
        frontend: "React / Next.js",
        backend: "Java / Node / DB",
        cloud: "Cloud & Edge",
        hackathon: "NASA Hackathon",
      },
      status: {
        live: "Live",
        completed: "Completato",
        inProgress: "In sviluppo",
      },
      categories: {
        hackathon: "Hackathon",
        webApp: "Web App",
        university: "Universitario",
        repository: "Repository",
      },
      items: {
        goNoGo: {
          title: "Go-No-Go",
          subtitle: "3D & Co-op · NASA Space Apps 2026",
          description:
            "Gioco web educativo di progettazione di missioni spaziali: dalla scelta degli obiettivi al CubeSat, dall’orbita al lancio. Realizzato in team per la NASA Space Apps Challenge 2026.",
          impact:
            "Campus 3D con Three.js, missioni cooperative fino a quattro persone, analisi orbitali con NASA GMAT e account su PostgreSQL con CI/CD su Azure.",
          challenge:
            "Rendere intuitiva la progettazione di una missione CubeSat direttamente nel browser senza sacrificare il rigore della meccanica orbitale.",
          architecture:
            "Scena 3D interattiva in Three.js, backend Node.js con persistenza PostgreSQL, validazione orbitale con NASA GMAT e pipeline CI/CD su Azure.",
          outcome:
            "Esperienza cooperativa fino a 4 partecipanti con salvataggio account e simulazione end-to-end dal payload al lancio.",
        },
        ducat: {
          title: "Ducat",
          subtitle: "Web · Desktop · iOS",
          description:
            "App di finanze personali per web, desktop e iPhone: movimenti in tre secondi, budget chiari e statistiche immediate.",
          impact:
            "Prodotto end-to-end con cache offline, sincronizzazione multi-dispositivo e build pronta per l’App Store.",
          challenge:
            "Ridurre al minimo l’attrito nella registrazione quotidiana delle spese mantenendo dati sempre disponibili anche offline.",
          architecture:
            "Interfaccia React impacchettata con Tauri per desktop e iOS, sincronizzazione e autenticazione su Supabase con cache locale offline-first.",
          outcome:
            "Inserimento di un movimento in meno di 3 secondi e base unica condivisa tra web, desktop e mobile.",
        },
        seenary: {
          title: "Seenary",
          subtitle: "Full Stack · AWS",
          description:
            "Tracker responsive per film, serie TV e anime, con progressi, valutazioni, recensioni e interfaccia multilingua.",
          impact:
            "Applicazione full-stack pronta per la produzione con Next.js, Java/Spring Boot e servizi serverless AWS con CI/CD.",
          challenge:
            "Offrire un catalogo veloce e personalizzabile con sincronizzazione dei progressi e supporto multilingua.",
          architecture:
            "Frontend Next.js su AWS Amplify, servizi backend Java/Spring Boot e componenti serverless AWS con rilascio automatizzato.",
          outcome:
            "Esperienza fluida tra ricerca, tracking episodi e recensioni in un prodotto full-stack completo.",
        },
        eventfinder: {
          title: "EventFinder",
          subtitle: "Next.js · Azure",
          description:
            "Applicazione Next.js live su Azure per scoprire eventi reali aggregati da Wikidata, fonti civiche e provider come Ticketmaster.",
          impact:
            "Ricerca responsive con filtri per città e data, deduplicazione cross-source, API route e pipeline CI/CD.",
          challenge:
            "Unificare fonti eterogenee di eventi eliminando duplicati e dati incompleti in tempo reale.",
          architecture:
            "Next.js + TypeScript con API route di normalizzazione e deduplicazione cross-source, deploy continuo su Azure App Service.",
          outcome:
            "Ricerca affidabile con risultati puliti filtrabili per data e località valida.",
        },
        isHormuzOpen: {
          title: "Is Hormuz Open",
          subtitle: "Edge · Cloudflare",
          description:
            "Web app minimale che indica se lo Stretto di Hormuz risulta aperto, citando sempre una fonte verificabile.",
          impact:
            "Rilascio end-to-end su Cloudflare Workers con dominio custom, CI/CD e risposta immediata.",
          challenge:
            "Fornire una risposta istantanea e trasparente a una domanda binaria supportata da fonti verificabili.",
          architecture:
            "Servizio edge in TypeScript con Hono eseguito su Cloudflare Workers, latenza minima e deploy automatico.",
          outcome:
            "UI essenziale ad altissima leggibilità, costi quasi zero e disponibilità globale sull’edge.",
        },
        exobabel: {
          title: "Exobabel",
          subtitle: "ML · NASA Space Apps 2025",
          description:
            "Progetto NASA Space Apps Challenge 2025 dedicato all’analisi e classificazione di esopianeti con approccio machine learning.",
          impact:
            "Integrazione tra UI moderna e logiche data-driven su un dominio scientifico ad alta complessità.",
          challenge:
            "Tradurre dataset astronomici e output di modelli ML in un’interfaccia esplorabile e comprensibile.",
          architecture:
            "Frontend React collegato a pipeline Python di analisi e classificazione machine learning, distribuito su Azure Static Web Apps.",
          outcome:
            "Prototipo funzionante consegnato nei tempi dell’hackathon con visualizzazione chiara dei candidati esopianeti.",
        },
        securityQuiz: {
          title: "Quiz Sicurezza dei sistemi informativi",
          subtitle: "PWA · Offline-first",
          description:
            "Simulazione PWA per preparare l’esame di sicurezza dei sistemi informativi con domande a risposta multipla tratte dalle prove passate.",
          impact:
            "Esperienza di studio offline-first con 73 affermazioni, cinque lingue, spiegazioni degli errori e deploy automatico su Cloudflare Pages.",
          challenge:
            "Creare uno strumento di studio rapido, installabile da telefono e utilizzabile anche senza connessione.",
          architecture:
            "Progressive Web App in HTML, CSS e JavaScript puro senza dipendenze superflue, con cache offline e deploy su Cloudflare Pages.",
          outcome:
            "73 quesiti commentati in 5 lingue, caricamento istantaneo e feedback immediato sugli errori.",
        },
      },
    },
    contact: {
      eyebrow: "Contatti",
      title: "Parliamo del tuo prossimo progetto",
      subtitle:
        "Disponibile da remoto per collaborazioni professionali, opportunità tech e sfide ingegneristiche con obiettivi chiari.",
      emailValue: "taiwo.o.solomon@gmail.com",
      primaryCta: "Scrivimi via email",
      copyCta: "Copia indirizzo",
      copiedCta: "Indirizzo copiato",
    },
    command: {
      title: "Azioni rapide",
      placeholder: "Cerca un progetto, una sezione o un'azione...",
      empty: "Nessuna azione trovata.",
      close: "Chiudi azioni rapide",
      groups: {
        actions: "Azioni",
        navigation: "Navigazione",
        projects: "Progetti",
      },
      items: {
        copyEmail: "Copia email",
        toggleTheme: "Cambia tema",
        toggleLanguage: "Switch to English",
        filterNasa: "Filtra progetti NASA Hackathon",
        resetFilter: "Mostra tutti i progetti",
      },
    },
    backToTop: "Torna su",
    footer: {
      shortcutHint: "Premi ⌘K per azioni rapide",
      remoteNote: "Remote-first",
    },
  },

  en: {
    nav: {
      skip: "Skip to content",
      menu: "Open or close menu",
      navigation: "Main navigation",
      languageLabel: "Passa a italiano",
      about: "Profile",
      skills: "Skills",
      projects: "Projects",
      contact: "Contact",
      goToContact: "Go to contact",
      cta: "Let's talk",
      langSwitch: "IT",
      themeToggle: "Toggle theme",
      home: "Home",
      more: "Settings",
      language: "Language",
      theme: "Theme",
      themeSystem: "Auto",
      themeLight: "Light",
      themeDark: "Dark",
      quickActions: "Quick actions",
    },
    hero: {
      badge: "Remote-first · Available for new projects",
      headline: ["Solid backends.", "Polished interfaces."],
      name: "Solomon Taiwo",
      role: "Software Engineer · Full Stack",
      description:
        "I design and build complete applications: services in Java and Spring Boot, fast interfaces in React and TypeScript, from initial analysis to production release.",
      primaryCta: "Explore projects",
      copyEmail: "Copy email",
      emailCopied: "Email copied",
      imageAlt: "Professional portrait of Solomon Taiwo",
      openPhoto: "Open photo",
      closePhoto: "Close photo",
      stats: {
        liveProducts: "Live products",
        nasaApps: "NASA Space Apps",
      },
      methodEyebrow: "How I work",
      methodSteps: [
        "Analyze goals, requirements, and constraints",
        "Incremental full-stack delivery",
        "Quality checks, tuning, and CI/CD",
      ],
    },
    about: {
      eyebrow: "Profile",
      title: "From problem to product.",
      intro:
        "I combine engineering rigor and pragmatism to turn complex requirements into fast, reliable digital products that stay maintainable over time.",
      educationTitle: "Background & education",
      timeline: [
        "Hands-on experience in web apps, data-driven projects, and real-user focused implementations.",
        "Master's in Computer Engineering (AI and Data Analysis) - Polytechnic University of Turin.",
        "Bachelor's degree in Computer Science - University of Ferrara.",
      ],
    },
    skills: {
      eyebrow: "Skills",
      title: "Technical stack",
      hint: "Click any highlighted technology to filter the projects where I use it.",
      activeFilterPrefix: "Active filter",
      clearFilter: "Clear filter",
      groups: [
        {
          id: "engineering",
          title: "Software Engineering",
          items: ["Java", "Spring Boot", "TypeScript", "JavaScript", "React", "Angular", "Next.js", "Node.js", "REST API", "Microservices", "Rust"],
        },
        {
          id: "data",
          title: "Data & AI",
          items: ["Python", "SQL", "PostgreSQL", "SQL Server", "MongoDB", "Machine Learning", "TensorFlow", "Data Analysis"],
        },
        {
          id: "delivery",
          title: "Cloud & Delivery",
          items: ["Git/GitHub", "CI/CD", "Azure", "Azure DevOps", "AWS", "Cloudflare", "Docker", "Agile/Scrum"],
        },
      ],
    },
    projects: {
      eyebrow: "Showcase",
      title: "Selected projects",
      featured: "Featured · NASA Space Apps 2026",
      viewProject: "Open project",
      openShort: "Open",
      detailsCta: "Details & architecture",
      showArch: "View architecture & choices",
      hideArch: "Hide architecture",
      archLabels: {
        challenge: "Challenge",
        architecture: "Architecture",
        outcome: "Impact",
      },
      close: "Close",
      previous: "Previous project",
      next: "Next project",
      countSingle: "1 project shown",
      countPlural: "{count} projects shown",
      emptyState: "No projects match the current filter.",
      resetFilters: "Show all projects",
      filters: {
        all: "All",
        frontend: "React / Next.js",
        backend: "Java / Node / DB",
        cloud: "Cloud & Edge",
        hackathon: "NASA Hackathon",
      },
      status: {
        live: "Live",
        completed: "Completed",
        inProgress: "In progress",
      },
      categories: {
        hackathon: "Hackathon",
        webApp: "Web App",
        university: "University",
        repository: "Repository",
      },
      items: {
        goNoGo: {
          title: "Go-No-Go",
          subtitle: "3D & Co-op · NASA Space Apps 2026",
          description:
            "Educational web game about space mission design: from stakeholder goals to the CubeSat, from orbit to launch. Built as a team for the NASA Space Apps Challenge 2026.",
          impact:
            "3D campus built with Three.js, joint missions for up to four players, orbital analysis with NASA GMAT, and PostgreSQL accounts with CI/CD on Azure.",
          challenge:
            "Make CubeSat mission planning intuitive inside the browser without sacrificing orbital mechanics accuracy.",
          architecture:
            "Interactive Three.js 3D campus, Node.js backend with PostgreSQL persistence, orbital analysis with NASA GMAT, and Azure CI/CD pipeline.",
          outcome:
            "Cooperative missions for up to 4 players with persistent accounts and end-to-end simulation from payload to launch.",
        },
        ducat: {
          title: "Ducat",
          subtitle: "Web · Desktop · iOS",
          description:
            "Personal finance app for web, desktop, and iPhone: log an expense in three seconds with clear budgets and insights.",
          impact:
            "End-to-end product with offline caching, cross-device sync, and an App Store-ready build.",
          challenge:
            "Remove friction from daily expense tracking while keeping everything fast and usable offline.",
          architecture:
            "React interface packaged with Tauri for desktop and iOS, backed by Supabase auth/sync and offline-first local caching.",
          outcome:
            "Sub-3-second expense entry and a single shared codebase spanning web, desktop, and iPhone.",
        },
        seenary: {
          title: "Seenary",
          subtitle: "Full Stack · AWS",
          description:
            "Responsive tracker for films, TV series, and anime, with progress tracking, ratings, reviews, and a multilingual UX.",
          impact:
            "Production-ready full-stack application built with Next.js, Java/Spring Boot, and AWS serverless services with CI/CD.",
          challenge:
            "Deliver a fast, customizable media tracker with reliable progress sync and multilingual support.",
          architecture:
            "Next.js frontend on AWS Amplify paired with Java/Spring Boot services and AWS serverless infrastructure with CI/CD.",
          outcome:
            "Cohesive full-stack product combining discovery, episode progress, ratings, and reviews.",
        },
        eventfinder: {
          title: "EventFinder",
          subtitle: "Next.js · Azure",
          description:
            "Live Next.js application on Azure for discovering real events from Wikidata, civic sources, and providers such as Ticketmaster.",
          impact:
            "Responsive search with valid-city and date filters, cross-source deduplication, API routes, and CI/CD pipeline.",
          challenge:
            "Merge heterogeneous event feeds while removing duplicates and normalizing incomplete records on the fly.",
          architecture:
            "Next.js and TypeScript with API routes handling cross-source normalization and deduplication, deployed via CI/CD on Azure.",
          outcome:
            "Fast, clean event discovery filtered by verified city and date range.",
        },
        isHormuzOpen: {
          title: "Is Hormuz Open",
          subtitle: "Edge · Cloudflare",
          description:
            "Minimal web app reporting whether the Strait of Hormuz appears open, always citing a verifiable source.",
          impact:
            "End-to-end release on Cloudflare Workers with a custom domain, CI/CD, and instant edge response.",
          challenge:
            "Provide an instant, transparent answer to a binary status question backed by verifiable citations.",
          architecture:
            "TypeScript edge service with Hono deployed on Cloudflare Workers with automated CI/CD.",
          outcome:
            "Ultra-minimal UI with global low-latency delivery and near-zero operational overhead.",
        },
        exobabel: {
          title: "Exobabel",
          subtitle: "ML · NASA Space Apps 2025",
          description:
            "NASA Space Apps Challenge 2025 project focused on exoplanet analysis and classification with a machine learning approach.",
          impact:
            "Integration of modern UI and data-driven logic on a high-complexity scientific domain.",
          challenge:
            "Turn astronomical datasets and ML classification outputs into a clear, interactive exploration interface.",
          architecture:
            "React frontend connected to Python machine learning analysis pipelines, deployed on Azure Static Web Apps.",
          outcome:
            "Working hackathon prototype translating complex exoplanet signals into clear visual insights.",
        },
        securityQuiz: {
          title: "Information Systems Security Quiz",
          subtitle: "PWA · Offline-first",
          description:
            "PWA study simulator for the Information Systems Security exam, with multiple-choice questions derived from past papers.",
          impact:
            "Offline-first study experience with 73 statements, five languages, mistake explanations, and automatic deployment on Cloudflare Pages.",
          challenge:
            "Build a fast, installable exam prep tool that works reliably on phones even without connectivity.",
          architecture:
            "Zero-bloat HTML, CSS, and vanilla JavaScript Progressive Web App with offline caching on Cloudflare Pages.",
          outcome:
            "73 annotated questions across 5 languages with instant load times and clear error explanations.",
        },
      },
    },
    contact: {
      eyebrow: "Contact",
      title: "Let's discuss your next project",
      subtitle:
        "Available remotely for professional collaborations, tech opportunities, and engineering challenges with clear goals.",
      emailValue: "taiwo.o.solomon@gmail.com",
      primaryCta: "Email me",
      copyCta: "Copy address",
      copiedCta: "Address copied",
    },
    command: {
      title: "Quick actions",
      placeholder: "Search a project, section, or action...",
      empty: "No matching actions.",
      close: "Close quick actions",
      groups: {
        actions: "Actions",
        navigation: "Navigation",
        projects: "Projects",
      },
      items: {
        copyEmail: "Copy email",
        toggleTheme: "Toggle theme",
        toggleLanguage: "Passa a italiano",
        filterNasa: "Filter NASA Hackathon projects",
        resetFilter: "Show all projects",
      },
    },
    backToTop: "Back to top",
    footer: {
      shortcutHint: "Press ⌘K for quick actions",
      remoteNote: "Remote-first",
    },
  },
};
