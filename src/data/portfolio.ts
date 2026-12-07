export type Locale = 'es' | 'en';

export interface SocialLink {
  platform: string;
  url: string;
}

export interface Profile {
  name: string;
  role: string;
  status: string;
  tagline: string;
  summary: string;
  socials: SocialLink[];
}

export interface Stat {
  num: string;
  label: string;
}

export interface ExperienceRole {
  role: string;
  period: string;
  description: string[];
  tags: string[];
}

export interface Experience {
  company: string;
  period: string;
  duration?: string;
  current?: boolean;
  location?: string;
  roles: ExperienceRole[];
}

export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  year?: string;
  client?: string;
  link?: string;
  image?: string;
  github?: string;
}

export interface About {
  paragraphs: string[];
  meta: Array<[string, string]>;
}

export interface SectionTitles {
  about: string;
  aboutHeadline: string;
  experience: string;
  experienceHeadline: string;
  projects: string;
  projectsHeadline: string;
}

export interface PortfolioData {
  profile: Profile;
  sections: SectionTitles;
  about: About;
  experiences: Experience[];
  featuredProjects: Project[];
  stats: Stat[];
}

export interface LocaleMessages {
  nav: {
    about: string;
    experience: string;
    projects: string;
    contact: string;
  };
  actions: {
    viewAllProjects: string;
    viewFullExperience: string;
    backHome: string;
    visitProject: string;
    workTogether: string;
    seeProjects: string;
    theme: string;
  };
  pages: {
    projectsTitle: string;
    experienceTitle: string;
  };
  contact: {
    kicker: string;
    headline: string;
    description: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    submit: string;
    submitting: string;
    success: string;
    errorGeneric: string;
    errorCaptcha: string;
    errorRequiredName: string;
    errorRequiredEmail: string;
    errorInvalidEmail: string;
    errorRequiredMessage: string;
  };
}

export const PORTFOLIO_BY_LOCALE: Record<Locale, PortfolioData> = {
  es: {
    profile: {
      name: 'Ismael Hurtado Vargas',
      role: 'Senior Full-Stack Engineer · IA / LLM',
      status: 'Lima, PE',
      tagline: 'Construyo productos web y móviles que combinan rendimiento, diseño cuidado y automatización con IA.',
      summary: 'Construyo productos web y móviles con enfoque en rendimiento, UX y automatización con IA.',
      socials: [
        { platform: 'GitHub', url: 'https://github.com/ismaellhv' },
        { platform: 'LinkedIn', url: 'https://linkedin.com/in/ihurtadov' },
      ],
    },
    sections: {
      about: 'Acerca de mí',
      aboutHeadline: 'Ingeniero Full-Stack centrado en producto, performance y craft.',
      experience: 'Experiencia',
      experienceHeadline: 'Roles donde he construido cosas reales.',
      projects: 'Trabajo seleccionado',
      projectsHeadline: 'Trabajo seleccionado.',
    },
    about: {
      paragraphs: [
        'Soy un desarrollador Full-Stack apasionado con buen ojo para el diseño y motivación por el rendimiento. Trabajo en tecnología desde 2014 y como desarrollador profesional desde 2016, perfeccionando habilidades tanto en frontend como en backend.',
        'Me especializo en la intersección entre sistemas backend complejos e interfaces intuitivas. Actualmente exploro las potencialidades de la IA en el desarrollo de software, automatizando flujos de trabajo y creando aplicaciones más inteligentes.',
      ],
      meta: [
        ['Ubicación', 'Lima, Perú'],
        ['Idiomas', 'Español · Inglés'],
        ['Enfoque', 'Web · Mobile · IA'],
      ],
    },
    stats: [
      { num: '10+', label: 'Años en tech' },
      { num: '20+', label: 'Sistemas en producción' },
      { num: '6+', label: 'Empresas / clientes' },
    ],
    experiences: [
      {
        company: 'Sicred Informática Ltda',
        period: 'Ene 2026 a Jul 2026',
        duration: '7 meses',
        location: 'México · Remoto',
        roles: [
          {
            role: 'Full-Stack Developer',
            period: 'Ene 2026 a Jul 2026',
            description: [
              'Plataforma de microservicios (NestJS + Fastify + Prisma) para la gestión de promotores y operaciones de crédito, con arquitectura Hexagonal + DDD + Clean.',
              'App móvil (React Native + Expo) y frontend web (React + RSuite + Tailwind) que consumen los microservicios.',
              'Plataforma jurídica de comparación de documentos: microservicio de OCR en Python (FastAPI + PyMuPDF + Tesseract) y motor de IA self-hosted (Ollama) con chat que resume expedientes.',
              'CI/CD con GitHub Actions (Docker Buildx, versionado semántico) y seguridad con Cloudflare (WAF, rate limiting, Turnstile) + Helmet.',
            ],
            tags: ['NestJS', 'React Native', 'Prisma', 'Python', 'Ollama', 'Cloudflare'],
          },
        ],
      },
      {
        company: 'Municipalidad Metropolitana de Lima',
        period: 'Jul 2023 a Dic 2025',
        duration: '2 años y medio',
        location: 'Lima, Perú',
        roles: [
          {
            role: 'Analista Programador Senior',
            period: 'Jul 2023 a Dic 2025',
            description: [
              'Parte del equipo que desarrolló el SIAM: microservicios Node.js/TypeScript con Docker, CI/CD por módulo (GitHub Actions) y arquitectura Hexagonal + DDD.',
              'Módulos del Sistema de Fiscalización Electrónica (foto y videopapeletas): APIs REST, visor geoespacial (deck.gl/Leaflet) y streaming de video.',
              'Módulo de Licencias de Funcionamiento: giros de negocio, nivel de riesgo, ITSE, anuncios publicitarios y emisión con resolución firmada digitalmente.',
              'LimaBot: chatbot de atención al ciudadano con OpenAI/GPT (trámites, servicios y TUPA).',
              'Firma Perú (PCM) e integraciones con el PIDE del Estado (RENIEC, SAT, Migraciones).',
            ],
            tags: ['React', 'NestJS', 'OpenAI', 'deck.gl', 'Docker'],
          },
        ],
      },
      {
        company: 'Autoridad de Transporte Urbano (ATU)',
        period: 'Ene 2021 a Ene 2023',
        duration: '2 años',
        location: 'Remoto, Perú',
        roles: [
          {
            role: 'Analista Programador',
            period: 'Ene 2021 a Ene 2023',
            description: [
              'Módulo de papeletas del Sistema de Registro de Actividades (SRA) con APIs REST (Node.js/Express, SOLID).',
              'Módulo TUPA de la Pasarela de Pagos (JWT + Niubiz).',
              'Control de accesos (Ficha Sintomatológica) y consulta de pagos y deudas (SISATU).',
              'Gestión de almacén y órdenes de trabajo (Sistema de Gestión Operativa).',
              'Mejoras y mantenimiento del sistema de convocatoria (SISCON).',
            ],
            tags: ['Node.js', 'Express', 'SQL Server', 'Niubiz'],
          },
        ],
      },
      {
        company: 'Cobra Perú',
        period: 'Dic 2014 a Dic 2020',
        duration: '6 años',
        location: 'Lima, Perú',
        roles: [
          {
            role: 'Analista de Sistemas — Central',
            period: '2018 a 2020',
            description: [
              'Lideré la selección y formación del equipo de desarrollo web (JS/Node.js) e implementé el sistema GIA de gestión integral de administración (Zona Andina).',
              'Administré bases de datos (SQL Server, MongoDB) y tableros de BI (Qlik Sense, Power BI) para la alta dirección.',
            ],
            tags: ['JavaScript', 'Node.js', 'Qlik Sense', 'Power BI'],
          },
          {
            role: 'Analista Programador — Telecomunicaciones',
            period: '2016 a 2018',
            description: [
              'Módulos y reportes de producción y calidad (JS/Node.js) y automatización del envío de indicadores por correo (C# + SQL Server).',
            ],
            tags: ['JavaScript', 'Node.js', 'C#', 'SQL Server'],
          },
          {
            role: 'Desarrollador BD / Analista Programador',
            period: '2015 a 2016',
            description: [
              'Procedimientos almacenados de indicadores (SQL Server 2008 R2) y automatización de backups de base de datos.',
            ],
            tags: ['SQL Server'],
          },
          {
            role: 'Analista Estadístico',
            period: 'Dic 2014 a 2015',
            description: [
              'Análisis de indicadores de producción y calidad del cliente Telefónica del Perú.',
              'Dashboards y KPIs corporativos en Power BI.',
            ],
            tags: ['Power BI', 'SQL Server', 'C#'],
          },
        ],
      },
    ],
    featuredProjects: [
      {
        id: '01',
        title: 'Portfolio v1',
        description: 'Portfolio personal v1 construido con React, TailwindCSS, NodeJS y TypeScript.',
        tags: ['React', 'Tailwind', 'Node.js', 'TypeScript'],
        year: '2024',
        client: 'Personal',
        link: 'https://v1.ismaelhv.com/',
        github: 'https://github.com/IsmaellHV/portfolio-frontend-v1',
        image: '/src/assets/projects/portfolio-v1.png',
      },
      {
        id: '02',
        title: 'FastLink',
        description:
          'Acortador de URLs gratis, rápido y privado. Protección anti-bots con Cloudflare Turnstile y soporte multi-idioma.',
        tags: ['Astro', 'React', 'TailwindCSS', 'TypeScript'],
        year: '2025',
        client: 'Personal',
        link: 'https://ismaelhv.com/fastlink/',
        github: 'https://github.com/IsmaellHV/fastlink',
        image: '/src/assets/projects/fastlink.png',
      },
      {
        id: '03',
        title: 'DevTools',
        description:
          'Set de utilidades para desarrolladores en el navegador: Base64, QR, JSON, AES, JWT y más. Todo se ejecuta localmente, sin uploads.',
        tags: ['Astro', 'React', 'TailwindCSS', 'TypeScript'],
        year: '2025',
        client: 'Personal',
        link: 'https://ismaelhv.com/tools/',
        github: 'https://github.com/IsmaellHV/tools',
        image: '/src/assets/projects/tools.png',
      },
      {
        id: '04',
        title: 'waHub',
        description:
          'Hub para conectar números de WhatsApp con agentes IA y automatizar respuestas. Pensado para agencias y desarrolladores.',
        tags: ['Next.js', 'React', 'TypeScript', 'AI'],
        year: '2025',
        client: 'Personal',
        link: 'https://ismaelhv.com/wahub/',
        github: 'https://github.com/IsmaellHV/wahub-frontend',
        image: '/src/assets/projects/wahub.png',
      },
    ],
  },
  en: {
    profile: {
      name: 'Ismael Hurtado Vargas',
      role: 'Senior Full-Stack Engineer · AI / LLM',
      status: 'Lima, PE',
      tagline:
        'I build web and mobile products that pair performance with thoughtful design and AI-powered automation.',
      summary: 'Building web and mobile products focused on performance, UX, and AI automation.',
      socials: [
        { platform: 'GitHub', url: 'https://github.com/ismaellhv' },
        { platform: 'LinkedIn', url: 'https://linkedin.com/in/ihurtadov' },
      ],
    },
    sections: {
      about: 'About me',
      aboutHeadline: 'Full-stack engineer focused on product, performance, and craft.',
      experience: 'Experience',
      experienceHeadline: "Where I've built real things.",
      projects: 'Selected work',
      projectsHeadline: 'Selected work.',
    },
    about: {
      paragraphs: [
        "I'm a passionate full-stack developer with an eye for design and a drive for performance. I've been in tech since 2014 and shipping professionally since 2016, refining both frontend and backend craft.",
        "I sit at the intersection of complex backend systems and intuitive interfaces. Right now I'm exploring AI in software development — automating workflows and building smarter apps.",
      ],
      meta: [
        ['Location', 'Lima, Peru'],
        ['Languages', 'Spanish · English'],
        ['Focus', 'Web · Mobile · AI'],
      ],
    },
    stats: [
      { num: '10+', label: 'Years in tech' },
      { num: '20+', label: 'Shipped systems' },
      { num: '6+', label: 'Companies / clients' },
    ],
    experiences: [
      {
        company: 'Sicred Informática Ltda',
        period: 'Jan 2026 to Jul 2026',
        duration: '7 mos',
        location: 'Mexico · Remote',
        roles: [
          {
            role: 'Full-Stack Developer',
            period: 'Jan 2026 to Jul 2026',
            description: [
              'Microservices platform (NestJS + Fastify + Prisma) for credit-agent management and operations, with Hexagonal + DDD + Clean architecture.',
              'Mobile app (React Native + Expo) and web frontend (React + RSuite + Tailwind) consuming the microservices.',
              'Legal-document comparison platform: an in-house OCR microservice in Python (FastAPI + PyMuPDF + Tesseract) and a self-hosted AI engine (Ollama) with a chat that summarizes case files.',
              'CI/CD with GitHub Actions (Docker Buildx, semantic versioning) and security with Cloudflare (WAF, rate limiting, Turnstile) + Helmet.',
            ],
            tags: ['NestJS', 'React Native', 'Prisma', 'Python', 'Ollama', 'Cloudflare'],
          },
        ],
      },
      {
        company: 'Lima Metropolitan Municipality',
        period: 'Jul 2023 to Dec 2025',
        duration: '2.5 yrs',
        location: 'Lima, Peru',
        roles: [
          {
            role: 'Senior Programmer Analyst',
            period: 'Jul 2023 to Dec 2025',
            description: [
              'Part of the team that developed SIAM: Node.js/TypeScript microservices with Docker, per-module CI/CD (GitHub Actions) and Hexagonal + DDD architecture.',
              'Modules of the Electronic Enforcement System (photo and video tickets): REST APIs, a geospatial viewer (deck.gl/Leaflet) and video streaming.',
              'Business Operating Licenses module: business activities, risk level, ITSE safety inspection, advertising permits and issuance with a digitally signed resolution.',
              'LimaBot: a citizen-support chatbot with OpenAI/GPT (procedures, services and TUPA).',
              'Firma Perú (PCM) digital signing and government PIDE integrations (RENIEC, SAT, Immigration).',
            ],
            tags: ['React', 'NestJS', 'OpenAI', 'deck.gl', 'Docker'],
          },
        ],
      },
      {
        company: 'Urban Transport Authority (ATU)',
        period: 'Jan 2021 to Jan 2023',
        duration: '2 yrs',
        location: 'Remote, Peru',
        roles: [
          {
            role: 'Programmer Analyst',
            period: 'Jan 2021 to Jan 2023',
            description: [
              'Tickets module of the Activity Registration System (SRA) with REST APIs (Node.js/Express, SOLID).',
              'TUPA module of the Payment Gateway (JWT + Niubiz).',
              'Access control (Symptomatology Record) and payments & debt inquiry (SISATU).',
              'Warehouse and work-order management (Operational Management System).',
              'Improvements and maintenance of the recruitment system (SISCON).',
            ],
            tags: ['Node.js', 'Express', 'SQL Server', 'Niubiz'],
          },
        ],
      },
      {
        company: 'Cobra Perú',
        period: 'Dec 2014 to Dec 2020',
        duration: '6 yrs',
        location: 'Lima, Peru',
        roles: [
          {
            role: 'Systems Analyst — Head Office',
            period: '2018 to 2020',
            description: [
              'Led the selection and training of the web development team (JS/Node.js) and implemented the GIA integrated administration system (Andean Zone).',
              'Administered databases (SQL Server, MongoDB) and BI dashboards (Qlik Sense, Power BI) for senior management.',
            ],
            tags: ['JavaScript', 'Node.js', 'Qlik Sense', 'Power BI'],
          },
          {
            role: 'Programmer Analyst — Telecommunications',
            period: '2016 to 2018',
            description: [
              'Modules and production/quality reports (JS/Node.js) and automated delivery of indicators by email (C# + SQL Server).',
            ],
            tags: ['JavaScript', 'Node.js', 'C#', 'SQL Server'],
          },
          {
            role: 'Database Developer / Programmer Analyst',
            period: '2015 to 2016',
            description: [
              'Stored procedures for indicators (SQL Server 2008 R2) and automated database backups.',
            ],
            tags: ['SQL Server'],
          },
          {
            role: 'Statistical Analyst',
            period: 'Dec 2014 to 2015',
            description: [
              'Production and quality KPI analysis for the client Telefónica del Perú.',
              'Corporate dashboards and KPIs in Power BI.',
            ],
            tags: ['Power BI', 'SQL Server', 'C#'],
          },
        ],
      },
    ],
    featuredProjects: [
      {
        id: '01',
        title: 'Portfolio v1',
        description: 'Personal portfolio v1 built with React, TailwindCSS, NodeJS and TypeScript.',
        tags: ['React', 'Tailwind', 'Node.js', 'TypeScript'],
        year: '2024',
        client: 'Personal',
        link: 'https://v1.ismaelhv.com/',
        github: 'https://github.com/IsmaellHV/portfolio-frontend-v1',
        image: '/src/assets/projects/portfolio-v1.png',
      },
      {
        id: '02',
        title: 'FastLink',
        description:
          'Free, fast and privacy-friendly URL shortener. Cloudflare Turnstile protection and multi-language support.',
        tags: ['Astro', 'React', 'TailwindCSS', 'TypeScript'],
        year: '2025',
        client: 'Personal',
        link: 'https://ismaelhv.com/fastlink/',
        github: 'https://github.com/IsmaellHV/fastlink',
        image: '/src/assets/projects/fastlink.png',
      },
      {
        id: '03',
        title: 'DevTools',
        description:
          'Set of in-browser developer utilities: Base64, QR, JSON, AES, JWT and more. Everything runs locally — no uploads.',
        tags: ['Astro', 'React', 'TailwindCSS', 'TypeScript'],
        year: '2025',
        client: 'Personal',
        link: 'https://ismaelhv.com/tools/',
        github: 'https://github.com/IsmaellHV/tools',
        image: '/src/assets/projects/tools.png',
      },
      {
        id: '04',
        title: 'waHub',
        description:
          'Hub to connect WhatsApp numbers with AI agents and automate replies. Built for agencies and developers.',
        tags: ['Next.js', 'React', 'TypeScript', 'AI'],
        year: '2025',
        client: 'Personal',
        link: 'https://ismaelhv.com/wahub/',
        github: 'https://github.com/IsmaellHV/wahub-frontend',
        image: '/src/assets/projects/wahub.png',
      },
    ],
  },
};

export const MESSAGES_BY_LOCALE: Record<Locale, LocaleMessages> = {
  es: {
    nav: {
      about: 'Acerca',
      experience: 'Experiencia',
      projects: 'Proyectos',
      contact: 'Contacto',
    },
    actions: {
      viewAllProjects: 'Ver todos los proyectos',
      viewFullExperience: 'Ver experiencia completa',
      backHome: 'Volver al inicio',
      visitProject: 'Visitar proyecto',
      workTogether: 'Trabajemos juntos',
      seeProjects: 'Ver proyectos',
      theme: 'Tema',
    },
    pages: {
      projectsTitle: 'Proyectos',
      experienceTitle: 'Experiencia',
    },
    contact: {
      kicker: 'Contacto',
      headline: 'Conversemos sobre tu próximo proyecto.',
      description: 'Escríbeme y te responderé en menos de 24 horas.',
      nameLabel: 'Nombre',
      namePlaceholder: 'Tu nombre',
      emailLabel: 'Correo',
      emailPlaceholder: 'tu@correo.com',
      messageLabel: 'Mensaje',
      messagePlaceholder: '¿En qué puedo ayudarte?',
      submit: 'Enviar mensaje',
      submitting: 'Enviando...',
      success: 'Mensaje enviado. Te responderé pronto.',
      errorGeneric: 'No se pudo enviar el mensaje. Intenta nuevamente.',
      errorCaptcha: 'Verifica el captcha antes de enviar.',
      errorRequiredName: 'Ingresa tu nombre.',
      errorRequiredEmail: 'Ingresa tu correo.',
      errorInvalidEmail: 'Correo no válido.',
      errorRequiredMessage: 'Ingresa un mensaje.',
    },
  },
  en: {
    nav: {
      about: 'About',
      experience: 'Experience',
      projects: 'Projects',
      contact: 'Contact',
    },
    actions: {
      viewAllProjects: 'View all projects',
      viewFullExperience: 'View full experience',
      backHome: 'Back to home',
      visitProject: 'Visit project',
      workTogether: "Let's work together",
      seeProjects: 'See projects',
      theme: 'Theme',
    },
    pages: {
      projectsTitle: 'Projects',
      experienceTitle: 'Experience',
    },
    contact: {
      kicker: 'Contact',
      headline: "Let's talk about your next project.",
      description: 'Drop me a message and I will reply within 24 hours.',
      nameLabel: 'Name',
      namePlaceholder: 'Your name',
      emailLabel: 'Email',
      emailPlaceholder: 'you@email.com',
      messageLabel: 'Message',
      messagePlaceholder: 'How can I help?',
      submit: 'Send message',
      submitting: 'Sending...',
      success: 'Message sent. I will reply soon.',
      errorGeneric: 'Could not send the message. Please try again.',
      errorCaptcha: 'Complete the captcha before submitting.',
      errorRequiredName: 'Enter your name.',
      errorRequiredEmail: 'Enter your email.',
      errorInvalidEmail: 'Invalid email.',
      errorRequiredMessage: 'Enter a message.',
    },
  },
};

export const getPortfolioData = (locale: Locale): PortfolioData => {
  return PORTFOLIO_BY_LOCALE[locale];
};
