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
      themeSystem: "Sistema",
      themeLight: "Chiaro",
      themeDark: "Scuro",
      quickActions: "Azioni rapide",
    },
    hero: {
      badge: "Disponibile per collaborazioni",
      headline: ["Architetture solide.", "Prodotti curati."],
      name: "Solomon Taiwo",
      role: "Software Engineer · Full Stack",
      description: "Sviluppo applicazioni web, dalle API in Java alle interfacce in React e Angular, fino al rilascio sul cloud.",
      primaryCta: "Esplora i progetti",
      copyEmail: "Copia email",
      emailCopied: "Email copiata",
      imageAlt: "Ritratto professionale di Solomon Taiwo",
      openPhoto: "Apri la foto",
      closePhoto: "Chiudi la foto",
      stats: {
        liveProducts: "Prodotti live",
      },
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
      allTech: "Tutte le tecnologie",
      choose: "Scegli un progetto",
      eyebrow: "Progetti",
      title: "Progetti selezionati",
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
        all: "Tutti",
        frontend: "React / Next.js",
        backend: "Java / Node / DB",
        cloud: "Cloud & Edge",
      },
      status: {
        live: "Live",
        completed: "Completato",
        inProgress: "In sviluppo",
      },
      items: {
        goNoGo: {
          brief: "Progetta un satellite e portalo in orbita insieme ad altri tre giocatori.",
          title: "Go-No-Go",
          subtitle: "3D · Co-op",
          description:
            "Simulatore educativo di missioni spaziali: dalla definizione degli obiettivi al CubeSat, dall'orbita al lancio.",
          challenge:
            "Rendere accessibile la progettazione orbitale in browser mantenendo rigore tecnico e gioco cooperativo in tempo reale.",
          architecture:
            "Campus 3D in Three.js, backend Node.js con account su PostgreSQL, analisi orbitali via NASA GMAT e deploy CI/CD su Azure.",
          outcome:
            "Missioni cooperative fino a 4 partecipanti con simulazione completa dal payload alla finestra di lancio.",
        },
        miralia: {
          desktopBrief: "Un'opera d'arte al giorno, su web, iOS e Android.",
          brief: "Impara a guardare l'arte: un'opera al giorno, dettagli da scoprire e quiz.",
          title: "Miralia",
          subtitle: "Web · iOS · Android",
          description:
            "App per imparare a guardare davvero un'opera d'arte: ogni giorno un dipinto, una scultura o una stampa con la sua storia, dettagli da esplorare con lo zoom e domande che allenano l'occhio. Catalogo di oltre 4.000 opere da The Met, Cleveland, National Gallery of Art e Wikidata, in otto lingue.",
          challenge:
            "Far sentire l'esperienza di un museo su schermi molto diversi, con un catalogo ampio, immagini ad alta risoluzione e un profilo che segue l'utente tra i dispositivi, anche senza account.",
          architecture:
            "Un'unica base TypeScript con Expo, Expo Router e React Native Web per web, iOS e Android. Account con codice via email, sincronizzazione e catalogo su Supabase con Row Level Security; web su Cloudflare Pages, widget per la schermata Home e uso offline. CI su GitHub Actions con controlli di tipo, test e build.",
          outcome:
            "Web app live con 4.104 opere, quiz giornaliero, percorsi guidati e serie giornaliera, in otto lingue. Esportazioni iOS e Android verificate a ogni modifica.",
        },
        ducat: {
          desktopBrief: "Spese e budget su web, mobile e desktop.",
          brief: "Registra le spese anche offline e controlla quanto resta del budget.",
          title: "Ducat",
          subtitle: "Web · iOS · macOS · Windows",
          description:
            "App di finanza personale per registrare una spesa in pochi secondi, con budget, spese ricorrenti e statistiche. Si usa anche senza account, con i dati solo sul dispositivo.",
          challenge:
            "Rendere immediato il tracciamento quotidiano delle spese su web, telefono e computer, anche senza rete.",
          architecture:
            "Un'unica base React: Capacitor per iPhone e iPad, Tauri per macOS e Windows, web su Cloudflare. Account e sincronizzazione su Supabase (PostgreSQL, Auth, Realtime).",
          outcome:
            "Web app live, installer macOS e Windows con aggiornamenti automatici, app iPhone e iPad in beta su TestFlight. Dieci lingue.",
        },
        seenary: {
          desktopBrief: "Film, serie e anime in un unico diario.",
          brief: "Tieni il segno tra film, serie TV e anime, episodio dopo episodio.",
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
          brief: "Trova eventi per città e data, senza duplicati tra le fonti.",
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
          brief: "Verifica se lo Stretto di Hormuz è aperto e consulta la fonte.",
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
          brief: "Esplora i dati astronomici e identifica candidati esopianeti con il machine learning.",
          title: "Exobabel",
          subtitle: "AI & ML",
          description:
            "Piattaforma per l'identificazione automatica di esopianeti con modelli di machine learning.",
          challenge:
            "Trasformare dataset astronomici open-source e predizioni TensorFlow in uno strumento esplorabile in pochi clic.",
          architecture:
            "Interfaccia React connessa a pipeline Python e TensorFlow per analisi e classificazione, distribuita su Azure.",
          outcome:
            "Prototipo end-to-end con visualizzazione chiara dei candidati esopianeti.",
        },
        securityQuiz: {
          shortTitle: "Quiz sicurezza",
          brief: "Preparati con 73 domande commentate in cinque lingue, anche offline.",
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
      more: "Altre tecnologie",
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
          secondary: ["JavaScript", "React Native", "Expo", "Vue.js", "Quasar", "Tauri", "Three.js", "PWA"],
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
    },
    contact: {
      eyebrow: "Contatti",
      title: "Costruiamo qualcosa di solido",
      subtitle:
        "Disponibile per collaborazioni tecniche, consulenza backend/full-stack e nuove sfide ingegneristiche.",
      closingTitle: "Hai un progetto in mente?",
      closingSubtitle: "Raccontami di cosa hai bisogno e ne parliamo.",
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
        resetFilter: "Mostra tutti i progetti",
      },
    },
    backToTop: "Torna su",
    footer: {
      shortcutHint: "Premi ⌘K per azioni rapide",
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
      themeSystem: "System",
      themeLight: "Light",
      themeDark: "Dark",
      quickActions: "Quick actions",
    },
    hero: {
      badge: "Available for work",
      headline: ["Solid architectures.", "Polished products."],
      name: "Solomon Taiwo",
      role: "Software Engineer · Full Stack",
      description: "I build web applications, from Java APIs and React or Angular interfaces to cloud deployment.",
      primaryCta: "Explore projects",
      copyEmail: "Copy email",
      emailCopied: "Email copied",
      imageAlt: "Professional portrait of Solomon Taiwo",
      openPhoto: "Open photo",
      closePhoto: "Close photo",
      stats: {
        liveProducts: "Live products",
      },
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
      allTech: "All technologies",
      choose: "Choose a project",
      eyebrow: "Projects",
      title: "Selected projects",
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
        all: "All",
        frontend: "React / Next.js",
        backend: "Java / Node / DB",
        cloud: "Cloud & Edge",
      },
      status: {
        live: "Live",
        completed: "Completed",
        inProgress: "In progress",
      },
      items: {
        goNoGo: {
          brief: "Design a satellite and launch it with up to three other players.",
          title: "Go-No-Go",
          subtitle: "3D · Co-op",
          description:
            "Educational space mission design simulator: from mission goals and CubeSat assembly to orbit and launch.",
          challenge:
            "Make orbital mission planning intuitive in the browser while preserving physics accuracy and real-time cooperative gameplay.",
          architecture:
            "Interactive Three.js 3D campus, Node.js backend with PostgreSQL accounts, NASA GMAT orbital analysis, and Azure CI/CD.",
          outcome:
            "Cooperative missions for up to 4 players simulating every phase from payload selection to launch window.",
        },
        miralia: {
          desktopBrief: "One work of art a day, on web, iOS and Android.",
          brief: "Learn to look at art: one work a day, details to discover and quizzes.",
          title: "Miralia",
          subtitle: "Web · iOS · Android",
          description:
            "App for learning to really look at a work of art: each day a painting, sculpture or print with its story, details to explore with zoom and questions that train your eye. A catalogue of over 4,000 works from The Met, Cleveland, the National Gallery of Art and Wikidata, in eight languages.",
          challenge:
            "Bring a museum visit to very different screens, with a large catalogue, high-resolution images and a profile that follows the user across devices, even without an account.",
          architecture:
            "A single TypeScript codebase with Expo, Expo Router and React Native Web for web, iOS and Android. Email-code accounts, sync and catalogue on Supabase with Row Level Security; web on Cloudflare Pages, Home Screen widgets and offline use. CI on GitHub Actions with type checks, tests and builds.",
          outcome:
            "Live web app with 4,104 works, a daily quiz, guided trails and streaks, in eight languages. iOS and Android exports verified on every change.",
        },
        ducat: {
          desktopBrief: "Expenses and budgets across devices.",
          brief: "Track expenses offline and check your remaining budget.",
          title: "Ducat",
          subtitle: "Web · iOS · macOS · Windows",
          description:
            "Personal finance app to log an expense in seconds, with budgets, recurring expenses and analytics. It also works without an account, keeping data on the device only.",
          challenge:
            "Make daily expense tracking immediate on web, phone and desktop, even without a connection.",
          architecture:
            "A single React codebase: Capacitor for iPhone and iPad, Tauri for macOS and Windows, web on Cloudflare. Accounts and sync on Supabase (PostgreSQL, Auth, Realtime).",
          outcome:
            "Live web app, macOS and Windows installers with auto-updates, iPhone and iPad app in TestFlight beta. Ten languages.",
        },
        seenary: {
          desktopBrief: "Track films, series and anime in one place.",
          brief: "Keep track of films, TV series and anime, episode by episode.",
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
          brief: "Find events by city and date without duplicate listings.",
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
          brief: "Check whether the Strait of Hormuz is open and consult the source.",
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
          brief: "Explore astronomical data and identify exoplanet candidates with machine learning.",
          title: "Exobabel",
          subtitle: "AI & ML",
          description:
            "Platform for automatic exoplanet identification powered by machine learning.",
          challenge:
            "Turn open-source astronomical datasets and TensorFlow predictions into an interactive exploration tool.",
          architecture:
            "React frontend connected to Python and TensorFlow classification pipelines, deployed on Azure.",
          outcome:
            "End-to-end prototype presenting complex exoplanet candidates clearly.",
        },
        securityQuiz: {
          shortTitle: "Security quiz",
          brief: "Practise with 73 questions and explanations in five languages, even offline.",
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
      more: "More technologies",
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
          secondary: ["JavaScript", "React Native", "Expo", "Vue.js", "Quasar", "Tauri", "Three.js", "PWA"],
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
    },
    contact: {
      eyebrow: "Contact",
      title: "Let's build something solid",
      subtitle:
        "Available for engineering collaborations, backend/full-stack consulting, and meaningful technical challenges.",
      closingTitle: "Have a project in mind?",
      closingSubtitle: "Tell me what you need and let's talk it through.",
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
        resetFilter: "Show all projects",
      },
    },
    backToTop: "Back to top",
    footer: {
      shortcutHint: "Press ⌘K for quick actions",
    },
  },
};
