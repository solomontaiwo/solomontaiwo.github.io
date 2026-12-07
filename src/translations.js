export const translations = {
  it: {
    nav: {
      skip: "Vai al contenuto",
      menu: "Apri o chiudi menu",
      navigation: "Navigazione principale",
      languageLabel: "Switch to English",
      projects: "Progetti",
      skills: "Competenze",
      about: "Profilo",
      contact: "Contatti",
      cta: "Parliamone",
      more: "Impostazioni",
      language: "Lingua",
      theme: "Tema",
      themeSystem: "Auto",
      themeLight: "Chiaro",
      themeDark: "Scuro",
      quickActions: "Azioni rapide",
    },
    hero: {
      badge: "Remote-first · Disponibile per collaborazioni",
      headline: ["Architetture solide.", "Prodotti curati."],
      name: "Solomon Taiwo",
      role: "Software Engineer · Full Stack",
      description:
        "Progetto e sviluppo applicazioni complete: microservizi e API in Java e Spring Boot, interfacce moderne in React, Angular e TypeScript, fino al rilascio su cloud.",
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
      focusEyebrow: "Cosa costruisco",
      focusItems: [
        {
          label: "Backend",
          value: "Microservizi Java & Spring Boot, REST API, messaggistica JMS",
        },
        {
          label: "Frontend",
          value: "Web app React, Next.js, Angular e app multipiattaforma Tauri",
        },
        {
          label: "Data & Cloud",
          value: "PostgreSQL, SQL Server, MongoDB, Python/ML, Azure, AWS, Cloudflare",
        },
      ],
    },
    projects: {
      eyebrow: "Progetti",
      title: "Progetti selezionati",
      featured: "In evidenza · NASA Space Apps 2026",
      viewProject: "Apri progetto",
      openShort: "Apri",
      detailsCta: "Architettura & dettagli",
      showArch: "Vedi architettura & scelte",
      hideArch: "Nascondi architettura",
      showMore: "Mostra altri progetti ({count})",
      showLess: "Mostra meno",
      archLabels: {
        challenge: "Sfida",
        architecture: "Architettura",
        outcome: "Risultato",
      },
      close: "Chiudi",
      previous: "Progetto precedente",
      next: "Progetto successivo",
      countSingle: "1 progetto",
      countPlural: "{count} progetti",
      countPartial: "{shown} di {total} progetti",
      emptyState: "Nessun progetto corrisponde al filtro selezionato.",
      resetFilters: "Mostra tutti i progetti",
      filters: {
        all: "In evidenza",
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
      },
      items: {
        goNoGo: {
          title: "Go-No-Go",
          subtitle: "3D & Co-op · NASA Space Apps 2026",
          description:
            "Simulatore educativo di missioni spaziali realizzato per la NASA Space Apps Challenge 2026: dalla definizione degli obiettivi al CubeSat, dall'orbita al lancio.",
          challenge:
            "Rendere accessibile la progettazione orbitale in browser mantenendo rigore tecnico e gioco cooperativo in tempo reale.",
          architecture:
            "Campus 3D in Three.js, backend Node.js con account su PostgreSQL, analisi orbitali via NASA GMAT e deploy CI/CD su Azure.",
          outcome:
            "Missioni cooperative fino a 4 partecipanti con simulazione completa dal payload alla finestra di lancio.",
        },
        ducat: {
          title: "Ducat",
          subtitle: "Web · Desktop · iOS",
          description:
            "App di finanza personale progettata per registrare una spesa in tre secondi, con budget chiari, statistiche e funzionamento offline-first.",
          challenge:
            "Azzerare l'attrito nel tracciamento quotidiano delle spese mantenendo l'app immediata anche senza rete.",
          architecture:
            "Unica base React distribuita su web, desktop e iPhone tramite Tauri, con sync e auth su Supabase e cache locale.",
          outcome:
            "Inserimento spese sotto i 3 secondi e build multipiattaforma pronta per l'App Store.",
        },
        seenary: {
          title: "Seenary",
          subtitle: "Full Stack · Java & AWS",
          description:
            "Tracker multilingua per film, serie TV e anime con gestione progressi, valutazioni e recensioni su stack full-stack pronto per la produzione.",
          challenge:
            "Unire ricerca rapida, sincronizzazione dei progressi e supporto multilingua su un'architettura scalabile.",
          architecture:
            "Frontend Next.js su AWS Amplify integrato con servizi backend Java/Spring Boot, componenti serverless AWS e CI/CD.",
          outcome:
            "Esperienza fluida tra catalogo, tracking episodi e recensioni in un'unica piattaforma coerente.",
        },
        eventfinder: {
          title: "EventFinder",
          subtitle: "Next.js · Azure",
          description:
            "Motore di ricerca eventi che aggrega in tempo reale Wikidata, fonti civiche e provider come Ticketmaster eliminando i duplicati.",
          challenge:
            "Normalizzare feed eterogenei e rimuovere duplicati o località non valide senza rallentare la ricerca.",
          architecture:
            "Next.js + TypeScript con API route di deduplicazione cross-source e rilascio continuo su Azure App Service.",
          outcome:
            "Risultati puliti filtrabili per città verificata e intervallo di date su un'interfaccia reattiva.",
        },
        isHormuzOpen: {
          title: "Is Hormuz Open",
          subtitle: "Edge · Cloudflare Workers",
          description:
            "Utility edge minimale che risponde in un colpo d'occhio se lo Stretto di Hormuz risulta aperto, citando sempre una fonte verificabile.",
          challenge:
            "Offrire una risposta binaria istantanea, trasparente e verificabile a costi operativi quasi nulli.",
          architecture:
            "Servizio edge TypeScript con Hono eseguito su Cloudflare Workers, dominio custom e deploy automatizzato.",
          outcome:
            "Latenza minima a livello globale e interfaccia ridotta all'essenziale.",
        },
        exobabel: {
          title: "Exobabel",
          subtitle: "AI & ML · NASA Space Apps 2025",
          description:
            "Piattaforma sviluppata per la NASA Space Apps Challenge 2025 per l'identificazione automatica di esopianeti con modelli di machine learning.",
          challenge:
            "Trasformare dataset astronomici open-source e predizioni TensorFlow in uno strumento esplorabile in pochi clic.",
          architecture:
            "Interfaccia React connessa a pipeline Python e TensorFlow per analisi e classificazione, distribuita su Azure.",
          outcome:
            "Prototipo end-to-end consegnato nei tempi dell'hackathon con visualizzazione chiara dei candidati esopianeti.",
        },
        securityQuiz: {
          title: "Quiz Sicurezza dei Sistemi Informativi",
          subtitle: "PWA · Offline-first",
          description:
            "Simulatore d'esame installabile come Progressive Web App con 73 quesiti commentati in 5 lingue basati su prove reali.",
          challenge:
            "Creare uno strumento di ripasso velocissimo su smartphone, utilizzabile anche completamente offline.",
          architecture:
            "PWA in HTML, CSS e JavaScript puro senza dipendenze esterne, cache offline e deploy su Cloudflare Pages.",
          outcome:
            "Caricamento istantaneo, spiegazione puntuale degli errori e supporto completo a 5 lingue.",
        },
      },
    },
    skills: {
      eyebrow: "Competenze",
      title: "Stack tecnologico",
      subtitle: "Le tecnologie su cui lavoro ogni giorno, organizzate per area. Quelle con numero filtrano direttamente i progetti sopra.",
      coreLabel: "Core",
      activeFilterPrefix: "Filtro stack",
      clearFilter: "Rimuovi filtro",
      groups: [
        {
          id: "backend",
          title: "Backend & Architetture",
          summary: "Microservizi, API REST, integrazioni asincrone e persistenza affidabile.",
          core: ["Java", "Spring Boot", "Node.js", "REST API"],
          secondary: ["JPA/Hibernate", "Feign", "JMS / Service Bus", "Microservices", "Python", "Ruby on Rails", "Rust"],
        },
        {
          id: "frontend",
          title: "Frontend & Product",
          summary: "Interfacce web reattive, applicazioni desktop/mobile e grafica interattiva.",
          core: ["TypeScript", "React", "Next.js", "Angular"],
          secondary: ["JavaScript", "Vue.js", "Quasar", "Tauri", "Three.js", "PWA"],
        },
        {
          id: "dataAi",
          title: "Database, Data & AI",
          summary: "Modellazione relazionale e NoSQL, data analytics e modelli di machine learning.",
          core: ["PostgreSQL", "SQL Server", "MongoDB", "Python"],
          secondary: ["TensorFlow", "Machine Learning", "Data Analysis", "Supabase"],
        },
        {
          id: "cloud",
          title: "Cloud, Edge & Delivery",
          summary: "Deploy continui, containerizzazione, edge computing e lavoro in team Agile.",
          core: ["Azure", "AWS", "Cloudflare", "CI/CD"],
          secondary: ["Azure DevOps", "Docker", "Git", "Agile/Scrum"],
        },
      ],
    },
    about: {
      eyebrow: "Profilo",
      title: "Dal problema al prodotto.",
      intro:
        "Unisco solide basi in Ingegneria Informatica e AI a un approccio pragmatico: codice pulito, scelte architetturali chiare e attenzione reale all'esperienza d'uso.",
      educationTitle: "Formazione",
      education: [
        {
          degree: "Laurea Magistrale in Ingegneria Informatica",
          detail: "Artificial Intelligence & Data Analytics · Politecnico di Torino",
        },
        {
          degree: "Laurea in Informatica",
          detail: "Università degli Studi di Ferrara",
        },
      ],
      languagesTitle: "Lingue",
      languages: [
        { name: "Italiano", level: "Madrelingua" },
        { name: "Inglese", level: "C1 / C2" },
        { name: "Francese", level: "B1 / B2" },
      ],
    },
    contact: {
      eyebrow: "Contatti",
      title: "Costruiamo qualcosa di solido",
      subtitle:
        "Disponibile da remoto per collaborazioni tecniche, consulenza backend/full-stack e nuove sfide ingegneristiche.",
      emailValue: "taiwo.o.solomon@gmail.com",
      primaryCta: "Scrivimi via email",
      copyCta: "Copia indirizzo",
      copiedCta: "Indirizzo copiato",
    },
    command: {
      title: "Azioni rapide",
      placeholder: "Cerca un progetto, una tecnologia o un'azione...",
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
      projects: "Projects",
      skills: "Skills",
      about: "Profile",
      contact: "Contact",
      cta: "Let's talk",
      more: "Settings",
      language: "Language",
      theme: "Theme",
      themeSystem: "Auto",
      themeLight: "Light",
      themeDark: "Dark",
      quickActions: "Quick actions",
    },
    hero: {
      badge: "Remote-first · Available for collaborations",
      headline: ["Solid architectures.", "Polished products."],
      name: "Solomon Taiwo",
      role: "Software Engineer · Full Stack",
      description:
        "I design and build complete applications: microservices and APIs in Java and Spring Boot, modern interfaces in React, Angular, and TypeScript, through to cloud delivery.",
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
      focusEyebrow: "What I build",
      focusItems: [
        {
          label: "Backend",
          value: "Java & Spring Boot microservices, REST APIs, JMS messaging",
        },
        {
          label: "Frontend",
          value: "React, Next.js, Angular web apps & Tauri cross-platform apps",
        },
        {
          label: "Data & Cloud",
          value: "PostgreSQL, SQL Server, MongoDB, Python/ML, Azure, AWS, Cloudflare",
        },
      ],
    },
    projects: {
      eyebrow: "Projects",
      title: "Selected projects",
      featured: "Featured · NASA Space Apps 2026",
      viewProject: "Open project",
      openShort: "Open",
      detailsCta: "Architecture & details",
      showArch: "View architecture & choices",
      hideArch: "Hide architecture",
      showMore: "Show more projects ({count})",
      showLess: "Show less",
      archLabels: {
        challenge: "Challenge",
        architecture: "Architecture",
        outcome: "Outcome",
      },
      close: "Close",
      previous: "Previous project",
      next: "Next project",
      countSingle: "1 project",
      countPlural: "{count} projects",
      countPartial: "{shown} of {total} projects",
      emptyState: "No projects match the selected filter.",
      resetFilters: "Show all projects",
      filters: {
        all: "Featured",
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
      },
      items: {
        goNoGo: {
          title: "Go-No-Go",
          subtitle: "3D & Co-op · NASA Space Apps 2026",
          description:
            "Educational space mission design simulator built for NASA Space Apps Challenge 2026: from mission goals and CubeSat assembly to orbit and launch.",
          challenge:
            "Make orbital mission planning intuitive in the browser while preserving physics accuracy and real-time cooperative gameplay.",
          architecture:
            "Interactive Three.js 3D campus, Node.js backend with PostgreSQL accounts, NASA GMAT orbital analysis, and Azure CI/CD.",
          outcome:
            "Cooperative missions for up to 4 players simulating every phase from payload selection to launch window.",
        },
        ducat: {
          title: "Ducat",
          subtitle: "Web · Desktop · iOS",
          description:
            "Personal finance app built to log an expense in three seconds, with clear budgets, insights, and offline-first speed.",
          challenge:
            "Eliminate friction from daily expense tracking while keeping everything fast and usable without connectivity.",
          architecture:
            "Single React codebase shipped across web, desktop, and iPhone via Tauri, paired with Supabase auth/sync and local caching.",
          outcome:
            "Sub-3-second expense entry and an App Store-ready cross-platform build.",
        },
        seenary: {
          title: "Seenary",
          subtitle: "Full Stack · Java & AWS",
          description:
            "Multilingual tracker for films, TV series, and anime with episode progress, ratings, and reviews on a production-ready full-stack setup.",
          challenge:
            "Deliver fast discovery, reliable progress sync, and multilingual UX on a scalable architecture.",
          architecture:
            "Next.js frontend on AWS Amplify integrated with Java/Spring Boot backend services, AWS serverless components, and CI/CD.",
          outcome:
            "Cohesive end-to-end product unifying catalog discovery, tracking, and reviews.",
        },
        eventfinder: {
          title: "EventFinder",
          subtitle: "Next.js · Azure",
          description:
            "Real-time event search engine aggregating Wikidata, civic feeds, and providers like Ticketmaster with cross-source deduplication.",
          challenge:
            "Normalize heterogeneous event feeds and strip duplicates or invalid locations without slowing search.",
          architecture:
            "Next.js and TypeScript with cross-source deduplication API routes and continuous deployment on Azure App Service.",
          outcome:
            "Clean, reliable search results filterable by verified city and date range.",
        },
        isHormuzOpen: {
          title: "Is Hormuz Open",
          subtitle: "Edge · Cloudflare Workers",
          description:
            "Minimal edge utility reporting at a glance whether the Strait of Hormuz appears open, always citing a verifiable source.",
          challenge:
            "Deliver an instant, transparent binary answer backed by verifiable sources at near-zero operating cost.",
          architecture:
            "TypeScript edge service with Hono on Cloudflare Workers, custom domain, and automated CI/CD.",
          outcome:
            "Global low-latency delivery paired with an intentionally stripped-back interface.",
        },
        exobabel: {
          title: "Exobabel",
          subtitle: "AI & ML · NASA Space Apps 2025",
          description:
            "NASA Space Apps Challenge 2025 platform for automatic exoplanet identification powered by machine learning.",
          challenge:
            "Turn open-source astronomical datasets and TensorFlow predictions into an interactive exploration tool.",
          architecture:
            "React frontend connected to Python and TensorFlow classification pipelines, deployed on Azure.",
          outcome:
            "End-to-end hackathon prototype presenting complex exoplanet candidates clearly.",
        },
        securityQuiz: {
          title: "Information Systems Security Quiz",
          subtitle: "PWA · Offline-first",
          description:
            "Installable Progressive Web App exam simulator featuring 73 annotated questions in 5 languages derived from past papers.",
          challenge:
            "Build an instant mobile study tool that works reliably even with zero connectivity.",
          architecture:
            "Dependency-free HTML, CSS, and vanilla JavaScript PWA with offline caching deployed on Cloudflare Pages.",
          outcome:
            "Instant load times, mistake explanations, and full 5-language support.",
        },
      },
    },
    skills: {
      eyebrow: "Skills",
      title: "Technical stack",
      subtitle: "Technologies I work with across the stack. Items showing a count filter the matching projects above.",
      coreLabel: "Core",
      activeFilterPrefix: "Stack filter",
      clearFilter: "Clear filter",
      groups: [
        {
          id: "backend",
          title: "Backend & Architecture",
          summary: "Microservices, REST APIs, asynchronous integrations, and reliable persistence.",
          core: ["Java", "Spring Boot", "Node.js", "REST API"],
          secondary: ["JPA/Hibernate", "Feign", "JMS / Service Bus", "Microservices", "Python", "Ruby on Rails", "Rust"],
        },
        {
          id: "frontend",
          title: "Frontend & Product",
          summary: "Reactive web interfaces, cross-platform desktop/mobile apps, and interactive UI.",
          core: ["TypeScript", "React", "Next.js", "Angular"],
          secondary: ["JavaScript", "Vue.js", "Quasar", "Tauri", "Three.js", "PWA"],
        },
        {
          id: "dataAi",
          title: "Database, Data & AI",
          summary: "Relational & NoSQL modeling, data analytics, and machine learning pipelines.",
          core: ["PostgreSQL", "SQL Server", "MongoDB", "Python"],
          secondary: ["TensorFlow", "Machine Learning", "Data Analysis", "Supabase"],
        },
        {
          id: "cloud",
          title: "Cloud, Edge & Delivery",
          summary: "Continuous delivery, containerization, edge computing, and Agile workflows.",
          core: ["Azure", "AWS", "Cloudflare", "CI/CD"],
          secondary: ["Azure DevOps", "Docker", "Git", "Agile/Scrum"],
        },
      ],
    },
    about: {
      eyebrow: "Profile",
      title: "From problem to product.",
      intro:
        "I pair strong foundations in Computer Engineering and AI with a pragmatic mindset: clean code, clear architectural trade-offs, and genuine care for user experience.",
      educationTitle: "Education",
      education: [
        {
          degree: "Master's Degree in Computer Engineering",
          detail: "Artificial Intelligence & Data Analytics · Politecnico di Torino",
        },
        {
          degree: "Bachelor's Degree in Computer Science",
          detail: "University of Ferrara",
        },
      ],
      languagesTitle: "Languages",
      languages: [
        { name: "Italian", level: "Native" },
        { name: "English", level: "C1 / C2" },
        { name: "French", level: "B1 / B2" },
      ],
    },
    contact: {
      eyebrow: "Contact",
      title: "Let's build something solid",
      subtitle:
        "Available remotely for engineering collaborations, backend/full-stack consulting, and meaningful technical challenges.",
      emailValue: "taiwo.o.solomon@gmail.com",
      primaryCta: "Email me",
      copyCta: "Copy address",
      copiedCta: "Address copied",
    },
    command: {
      title: "Quick actions",
      placeholder: "Search a project, technology, or action...",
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
