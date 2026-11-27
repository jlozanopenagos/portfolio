import type { Locale } from "@/i18n/config";

export type TranslationDictionary = {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    home: string;
    experience: string;
    projects: string;
    about: string;
    contact: string;
    languageLabel: string;
  };
  sections: {
    experience: string;
    projects: string;
    about: string;
  };
  hero: {
    imageAlt: string;
    openToWork: string;
    greeting: string;
    role: string;
    introPrefix: string;
    introMiddle: string;
    introFocus: string;
    introSuffix: string;
    socialAriaLabel: string;
    contact: string;
  };
  about: {
    imageAlt: string;
    paragraph1: string;
    paragraph2: string;
    paragraph3: string;
  };
  experience: {
    listAriaLabel: string;
    learnMore: string;
  };
  projects: {
    code: string;
    preview: string;
    imagePending: string;
    shortsWorkflow: string;
  };
  footer: {
    basedOn: string;
    customizedByMe: string;
    contact: string;
  };
  theme: {
    chooseTheme: string;
    light: string;
    dark: string;
    system: string;
  };
};

export const ui: Record<Locale, TranslationDictionary> = {
  en: {
    meta: {
      title: "Julian Lozano's portfolio - QA engineer & automation specialist",
      description: "Hire Julian Lozano for testing and automation solutions.",
    },
    nav: {
      home: "home",
      experience: "background",
      projects: "projects",
      about: "about me",
      contact: "contact",
      languageLabel: "language",
    },
    sections: {
      experience: "Academic background & experience",
      projects: "Projects",
      about: "About me",
    },
    hero: {
      imageAlt:
        "Julian Lozano wearing sunglasses sits casually by a sunlit window with a brick wall background, smiling confidently",
      openToWork: "Open to work!",
      greeting: "Hi, I'm",
      role: "QA Engineer",
      introPrefix: "based in Bogota, Colombia",
      introMiddle: "focused on manual and automated testing for",
      introFocus: "web, mobile, and video games",
      introSuffix:
        "applications, ensuring quality, reliability, and a great user experience.",
      socialAriaLabel: "Social links and contact",
      contact: "Contact me",
    },
    about: {
      imageAlt:
        "Julian's personal illustration, a cartoon character with short brown hair, wearing a salmon shirt and glasses, smiling and looking friendly.",
      paragraph1:
        "I am Julian Lozano, a former French teacher who discovered a passion for technology and decided to transition into software development and quality assurance. My teaching background strengthened my attention to detail, communication skills, and ability to approach problems with patience and clarity.",
      paragraph2:
        "Today, I am focused on starting my career in software testing, where I can ensure that applications are reliable, user-friendly, and meet high-quality standards. I enjoy analyzing how systems work, identifying issues, and contributing to building better digital experiences.",
      paragraph3:
        "I am continuously learning and improving my technical skills, with strong motivation to grow as a QA professional and be part of a team that values quality and innovation.",
    },
    experience: {
      listAriaLabel: "Work experience",
      learnMore: "Learn more about ",
    },
    projects: {
      code: "Code",
      preview: "Preview",
      imagePending: "Screenshot pending",
      shortsWorkflow: "The auditor and video pipeline share 16 Google Sheets for script review, production, and release planning. Watch the shorts on YouTube by language.",
    },
    footer: {
      basedOn: "Based on a template by",
      customizedByMe: "customized by me",
      contact: "Contact",
    },
    theme: {
      chooseTheme: "choose theme",
      light: "light",
      dark: "dark",
      system: "system",
    },
  },
  es: {
    meta: {
      title: "Portafolio de Julian Lozano - ingeniero QA y especialista en automatización",
      description: "Contrata a Julian Lozano para soluciones de testing y automatización.",
    },
    nav: {
      home: "inicio",
      experience: "trayectoria",
      projects: "proyectos",
      about: "sobre mí",
      contact: "contacto",
      languageLabel: "idioma",
    },
    sections: {
      experience: "Formación académica y experiencia",
      projects: "Proyectos",
      about: "Sobre mí",
    },
    hero: {
      imageAlt:
        "Julian Lozano con gafas de sol está sentado de manera relajada junto a una ventana iluminada por el sol, con un fondo de pared de ladrillo, sonriendo con confianza.",
      openToWork: "Disponible para trabajar",
      greeting: "Hola, soy",
      role: "Ingeniero QA",
      introPrefix: "radicado en Bogotá, Colombia",
      introMiddle: "enfocado en pruebas manuales y automatizadas para",
      introFocus: "aplicaciones web, móviles y videojuegos",
      introSuffix:
        "asegurando calidad, confiabilidad y una gran experiencia de usuario.",
      socialAriaLabel: "Redes sociales y contacto",
      contact: "Contáctame",
    },
    about: {
      imageAlt:
        "Ilustración personal de Julian, un personaje animado cartoon con cabello castano corto, camisa color salmón y gafas, sonriendo con expresión amigable.",
      paragraph1:
        "Soy Julian Lozano, ex profesor de francés que descubrió una pasión por la tecnología y decidió hacer la transición al mundo del desarrollo de software y el aseguramiento de la calidad. Mi experiencia en la enseñanza fortaleció mi atención al detalle, mis habilidades de comunicación y mi capacidad para resolver problemas con paciencia y claridad.",
      paragraph2:
        "Hoy estoy enfocado en iniciar mi carrera en pruebas de software, donde puedo asegurar que las aplicaciones sean confiables, fáciles de usar y cumplan altos estándares de calidad. Disfruto analizar cómo funcionan los sistemas, identificar problemas y contribuir a construir mejores experiencias digitales.",
      paragraph3:
        "Aprendo y mejoro continuamente mis habilidades técnicas, con una fuerte motivación para crecer como profesional QA y formar parte de un equipo que valore la calidad y la innovación.",
    },
    experience: {
      listAriaLabel: "Experiencia laboral",
      learnMore: "Conoce más sobre ",
    },
    projects: {
      code: "Código",
      preview: "Demo",
      imagePending: "Captura pendiente",
      shortsWorkflow: "El auditor y el pipeline de video comparten 16 hojas de cálculo de Google para revisar guiones, producir videos y planificar su publicación. Mira los shorts en YouTube por idioma.",
    },
    footer: {
      basedOn: "Basado en una plantilla de",
      customizedByMe: "personalizada por mi",
      contact: "Contacto",
    },
    theme: {
      chooseTheme: "elegir tema",
      light: "claro",
      dark: "oscuro",
      system: "sistema",
    },
  },
  fr: {
    meta: {
      title: "Portfolio de Julian Lozano - ingénieur QA et spécialiste en automatisation",
      description: "Engagez Julian Lozano pour des solutions de test et d'automatisation.",
    },
    nav: {
      home: "accueil",
      experience: "parcours",
      projects: "projets",
      about: "à propos",
      contact: "contact",
      languageLabel: "langue",
    },
    sections: {
      experience: "Parcours académique et expérience",
      projects: "Projets",
      about: "À propos de moi",
    },
    hero: {
      imageAlt:
        "Julian Lozano portant des lunettes de soleil est assis de manière décontractée près d'une fenêtre ensoleillée avec un mur en briques en arrière-plan, affichant un sourire confiant.",
      openToWork: "Ouvert aux opportunités professionnelles",
      greeting: "Salut, je suis",
      role: "Ingénieur QA",
      introPrefix: "installé à Bogotá, Colombie",
      introMiddle: "axé sur les tests manuels et automatisés pour",
      introFocus: "applications web, mobiles et jeux vidéo",
      introSuffix:
        "en assurant qualité, fiabilité et une excellente expérience utilisateur.",
      socialAriaLabel: "Liens sociaux et contact",
      contact: "Me contacter",
    },
    about: {
      imageAlt:
        "Illustration personnelle de Julian, un personnage aux cheveux bruns courts, portant une chemise saumon et des lunettes, souriant avec un air amical.",
      paragraph1:
        "Je suis Julian Lozano, ancien professeur de français qui a découvert une passion pour la technologie et a décidé de se reconvertir dans le développement logiciel et l'assurance qualité. Mon parcours dans l'enseignement a renforcé mon sens du détail, mes compétences en communication et ma capacité à résoudre les problèmes avec patience et clarté.",
      paragraph2:
        "Aujourd'hui, je me concentre sur le lancement de ma carrière dans le test logiciel, afin de garantir des applications fiables, intuitives et conformes à des standards de qualité élevés. J'aime analyser le fonctionnement des systèmes, identifier les problèmes et contribuer à créer de meilleures expériences numériques.",
      paragraph3:
        "Je continue à apprendre et à améliorer mes compétences techniques, avec une forte motivation pour évoluer en tant que professionnel QA et rejoindre une équipe qui valorise la qualité et l'innovation.",
    },
    experience: {
      listAriaLabel: "Expérience professionnelle",
      learnMore: "En savoir plus sur ",
    },
    projects: {
      code: "Code",
      preview: "Aperçu",
      imagePending: "Capture à venir",
      shortsWorkflow: "L’auditeur et le pipeline vidéo utilisent les mêmes 16 feuilles Google Sheets pour réviser les scripts, produire les vidéos et planifier les sorties. Retrouvez les shorts sur YouTube par langue.",
    },
    footer: {
      basedOn: "Basé sur un modèle de",
      customizedByMe: "personnalisé par moi",
      contact: "Contact",
    },
    theme: {
      chooseTheme: "choisir le thème",
      light: "clair",
      dark: "sombre",
      system: "système",
    },
  },
};
