import { Language } from './language.service';

export interface LocalizedText {
  es: string;
  en: string;
}

export interface SkillItem {
  name: string;
  img?: string;
  badgeText?: string;
}

export interface SkillCategory {
  id: 'ai' | 'frontend' | 'backend' | 'databases' | 'tools';
  title: LocalizedText;
  subtitle: LocalizedText;
  featured?: boolean;
  skills: SkillItem[];
}

export interface ExperienceItem {
  role: LocalizedText;
  company: string;
  period: LocalizedText;
  location: string;
  summary: LocalizedText;
  highlights: { es: string[]; en: string[] };
  skills: SkillItem[];
}

export interface DiplomaAsset {
  title: LocalizedText;
  issuer: string;
  duration: LocalizedText;
  period: string;
  issuedDate: LocalizedText;
  pdfUrl: string;
  previewImg: string;
  downloadName: string;
}

export interface EducationItem {
  degree: LocalizedText;
  institution: string;
  period: LocalizedText;
  status: 'inProgress' | 'certified' | 'completed';
  description: LocalizedText;
  highlights?: { es: string[]; en: string[] };
  skills?: SkillItem[];
  diploma?: DiplomaAsset;
}

export interface ProjectItem {
  title: string;
  category: LocalizedText;
  imgUrl: string;
  github: string;
  demoUrl?: string;
  description: LocalizedText;
  highlights: { es: string[]; en: string[] };
  skills: SkillItem[];
}

export interface HeroMetric {
  value: LocalizedText;
  label: LocalizedText;
  detail: LocalizedText;
}

export const PROFILE = {
  fullName: 'Adrián Jiménez Jiménez',
  firstName: 'Adrián',
  lastName: 'Jiménez Jiménez',
  email: 'adrijj2004@gmail.com',
  phoneDisplay: '+34 617 781 596',
  phoneHref: 'tel:+34617781596',
  location: {
    es: 'Dos Hermanas, Sevilla',
    en: 'Dos Hermanas, Seville (Spain)',
  },
  githubUrl: 'https://github.com/AdrianJJim',
  linkedinUrl: 'https://www.linkedin.com/in/adrianjimenezjimenez/',
  portfolioUrl: 'https://adrianjjim.github.io/portfolio',
  cvPdfUrl: 'assets/documents/CV_Adrian_Jimenez.pdf?v=2',
  cvDownloadName: 'CV_Adrian_Jimenez_Jimenez.pdf',
  avatarUrl: 'assets/images/adrian-profile.jpg',
  languages: {
    es: [
      { name: 'Español', level: 'Nativo' },
      { name: 'Inglés', level: 'B2' },
    ],
    en: [
      { name: 'Spanish', level: 'Native' },
      { name: 'English', level: 'B2 (Upper-Intermediate)' },
    ],
  },
  mobility: {
    es: ['Carnet de conducir B y A2', 'Vehículo propio', 'Disponibilidad para desplazamientos y cambio de residencia'],
    en: ['Driving licences B & A2', 'Own vehicle', 'Available for travel & relocation'],
  },
  aboutParagraphs: {
    es: [
      'Soy Adrián, desarrollador Full Stack con experiencia práctica en React.js, Node.js, Java (Spring Boot), diseño e integración de APIs REST y contenedores Docker. Lo que más me motiva es eliminar trabajo repetitivo y construir software que genere un impacto directo y medible.',
      'En producción he desarrollado una plataforma completa para el alta de proveedores con generación automática de contratos en PDF, he conectado Primavera ERP y a3innuva mediante APIs REST con sincronización diaria y he automatizado la carga masiva (ETL) de fincas y parcelas en MongoDB.',
      'Trabajo activamente con Inteligencia Artificial tanto en el desarrollo diario como en la automatización e integración de flujos inteligentes. Combino esta práctica con el Grado en Inteligencia Artificial (UNED) y un certificado de 250 horas en Nanotraining en IA, listo para aportar velocidad, criterio técnico y soluciones modernas desde el primer día.',
    ],
    en: [
      'I am Adrián, a Full Stack Developer with hands-on production experience in React.js, Node.js, Java (Spring Boot), REST API architecture & integration, and Docker containers. What drives me most is eliminating repetitive manual work and building software with tangible business impact.',
      'In production, I built an internal supplier onboarding platform with automated PDF contract generation, connected Primavera ERP and a3innuva via REST APIs with daily CRON syncs, and automated large-scale ETL imports of farm and land-plot datasets into MongoDB.',
      'I actively work with Artificial Intelligence both in modern AI-assisted engineering workflows and in designing automated, intelligent solutions. I back this hands-on practice with a B.Sc. in Artificial Intelligence (UNED) and a 250-hour AI Nanotraining certification, ready to bring speed, quality, and modern capabilities from day one.',
    ],
  },
  focusAreas: {
    es: [
      'Trabajo con IA aplicada, automatización y flujos asistidos',
      'Diseño, consumo e integración de APIs REST y OAuth',
      'Entornos reproducibles y despliegue con Docker',
      'Desarrollo Full Stack (React, Node.js, Java / Spring Boot)',
    ],
    en: [
      'Applied AI, intelligent automation & AI-augmented workflows',
      'REST API design, consumption & OAuth security',
      'Reproducible environments & containerization with Docker',
      'Full Stack engineering (React, Node.js, Java / Spring Boot)',
    ],
  },
};

export const HERO_METRICS: HeroMetric[] = [
  {
    value: { es: 'IA Aplicada', en: 'Applied AI' },
    label: { es: 'Grado UNED + 250h Cert.', en: 'UNED B.Sc. + 250h Cert.' },
    detail: { es: 'Flujos con IA y automatización', en: 'AI workflows & automation' },
  },
  {
    value: { es: 'APIs & Docker', en: 'APIs & Docker' },
    label: { es: 'REST · OAuth · Contenedores', en: 'REST · OAuth · Containers' },
    detail: { es: 'Integraciones ERP, ETL y despliegues', en: 'ERP integrations, ETL & deploys' },
  },
  {
    value: { es: 'Full Stack', en: 'Full Stack' },
    label: { es: 'React · Node.js · Java', en: 'React · Node.js · Java' },
    detail: { es: 'Experiencia real en producción', en: 'Real production experience' },
  },
  {
    value: { es: 'Inglés B2', en: 'English B2' },
    label: { es: 'Español nativo', en: 'Native Spanish' },
    detail: { es: 'Vehículo propio y movilidad geográfica', en: 'Own vehicle & open to relocation' },
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    role: {
      es: 'Desarrollador Full Stack',
      en: 'Full Stack Developer',
    },
    company: 'De Prado Cervantes S.L.',
    period: {
      es: 'Marzo 2026 – Septiembre 2026',
      en: 'March 2026 – September 2026',
    },
    location: 'Sevilla',
    summary: {
      es: 'Desarrollo de plataformas internas, automatización documental e integraciones entre sistemas ERP/RRHH y bases de datos NoSQL.',
      en: 'Built internal business platforms, automated document workflows, and enterprise ERP/HR integrations with NoSQL data pipelines.',
    },
    highlights: {
      es: [
        'Creé una plataforma interna para el alta de proveedores y la generación automática de contratos de compraventa en PDF con Node.js y PDFKit, cubriendo todo el ciclo CRUD (validación, rechazo, edición, anulación y liquidaciones parciales o totales).',
        'Unifiqué los datos de empleados en una única vista integrando las APIs REST de a3innuva y Primavera ERP con sincronización diaria automatizada mediante tareas CRON.',
        'Automaticé la importación y transformación (ETL) de grandes volúmenes de datos de fincas y parcelas a MongoDB mediante scripts en Node.js.',
        'Desarrollé una SPA en React.js con Tailwind CSS y Bootstrap protegida mediante autenticación OAuth, autorización por tokens y control de roles bajo flujo GitFlow.',
      ],
      en: [
        'Built an internal supplier onboarding platform with automated purchase/sale PDF contract generation using Node.js and PDFKit, covering full CRUD workflows (validation, rejection, cancellation, and partial/full financial settlements).',
        'Unified employee data into a single operational view by integrating a3innuva and Primavera ERP REST APIs with automated daily CRON synchronization.',
        'Automated ETL processing and bulk import of large-scale farm and plot datasets into MongoDB using Node.js scripts.',
        'Delivered a responsive React.js SPA styled with Tailwind CSS and Bootstrap, secured with OAuth authentication, token-based authorization, role management, and GitFlow.',
      ],
    },
    skills: [
      { name: 'React.js', img: 'assets/icons/devicon--react.png' },
      { name: 'Node.js', img: 'assets/icons/akar-icons--node-fill.png' },
      { name: 'MongoDB', img: 'assets/icons/vscode-icons--file-type-mongo.png' },
      { name: 'APIs REST', img: 'assets/icons/dashicons--rest-api.png' },
      { name: 'JSON', badgeText: '{}' },
      { name: 'OAuth', img: 'assets/icons/cbi--oauth.png' },
      { name: 'Tailwind CSS', img: 'assets/icons/devicon--tailwindcss.png' },
      { name: 'Bootstrap', img: 'assets/icons/devicon--bootstrap.png' },
      { name: 'Git', img: 'assets/icons/skill-icons--git.png' },
    ],
  },
  {
    role: {
      es: 'Desarrollador Full Stack',
      en: 'Full Stack Developer',
    },
    company: 'Sagatech Servicios Informáticos',
    period: {
      es: 'Marzo 2025 – Septiembre 2025',
      en: 'March 2025 – September 2025',
    },
    location: 'Sevilla',
    summary: {
      es: 'Desarrollo de interfaces responsive, aplicaciones internas con Java/Spring Boot e integraciones a medida con PHP y APIs externas.',
      en: 'Developed responsive web interfaces, internal Java/Spring Boot backends, and custom integrations with PHP and external APIs.',
    },
    highlights: {
      es: [
        'Diseñé y desarrollé páginas web responsive optimizadas en UX y rendimiento utilizando Tailwind CSS, JavaScript, HTML5 y CSS3.',
        'Participé en aplicaciones internas desarrollando servicios backend y APIs REST con Java, Spring Boot y bases de datos SQL/MySQL.',
        'Desarrollé e integré plugins personalizados de WordPress en PHP y un sistema de recomendación de productos con mensajería automatizada mediante la API de WhatsApp.',
        'Trabajé siguiendo buenas prácticas de código limpio, control de versiones con Git/GitHub y metodología ágil Scrum.',
      ],
      en: [
        'Designed and built responsive websites focused on UX and cross-device performance with Tailwind CSS, JavaScript, HTML5, and CSS3.',
        'Contributed to internal applications building backend services and REST APIs with Java, Spring Boot, and SQL/MySQL databases.',
        'Developed custom WordPress plugins in PHP and implemented a product recommendation system with automated messaging via the WhatsApp API.',
        'Collaborated under Scrum agile methodology following clean-code practices, Git/GitHub version control, and deployment workflows.',
      ],
    },
    skills: [
      { name: 'Java', img: 'assets/icons/devicon--java.png' },
      { name: 'Spring Boot', img: 'assets/icons/simple-icons--springboot.png' },
      { name: 'SQL', img: 'assets/icons/vscode-icons--file-type-sql.png' },
      { name: 'JavaScript', img: 'assets/icons/skill-icons--javascript.png' },
      { name: 'Tailwind CSS', img: 'assets/icons/devicon--tailwindcss.png' },
      { name: 'APIs REST', img: 'assets/icons/dashicons--rest-api.png' },
      { name: 'PHP', img: 'assets/icons/material-icon-theme--php-elephant-pink.png' },
      { name: 'Git', img: 'assets/icons/skill-icons--git.png' },
    ],
  },
];

export const EDUCATIONS: EducationItem[] = [
  {
    degree: {
      es: 'Grado en Inteligencia Artificial',
      en: 'B.Sc. in Artificial Intelligence',
    },
    institution: 'UNED · Universidad Nacional de Educación a Distancia',
    period: {
      es: '2026 – Actualidad',
      en: '2026 – Present',
    },
    status: 'inProgress',
    description: {
      es: 'Formación universitaria oficial orientada a fundamentos matemáticos, aprendizaje automático, algoritmos inteligentes, ciencia de datos y desarrollo de sistemas basados en IA.',
      en: 'Official university degree focused on mathematical foundations, machine learning, intelligent algorithms, data science, and AI-powered software engineering.',
    },
  },
  {
    degree: {
      es: 'Curso de Nanotraining en Inteligencia Artificial',
      en: 'Artificial Intelligence Nanotraining Course',
    },
    institution: 'Universidad de Nebrija · Escuela de Empresa',
    period: {
      es: 'Marzo 2026 – Septiembre 2026 · 250 horas',
      en: 'March 2026 – September 2026 · 250 hours',
    },
    status: 'certified',
    description: {
      es: 'Certificación intensiva de 250 horas en Inteligencia Artificial aplicada, superando con éxito las evaluaciones finales y consolidando capacidades prácticas para integrar IA en soluciones reales.',
      en: 'Intensive 250-hour applied Artificial Intelligence certification, successfully completing final assessments and strengthening practical skills to integrate AI into real-world products.',
    },
    diploma: {
      title: {
        es: 'Certificado · Curso de Nanotraining en Inteligencia Artificial',
        en: 'Certificate · Artificial Intelligence Nanotraining Course',
      },
      issuer: 'Escuela de Empresa · Universidad de Nebrija',
      duration: {
        es: '250 horas',
        en: '250 hours',
      },
      period: '16/03/2026 – 16/09/2026',
      issuedDate: {
        es: 'Madrid, Agosto de 2026',
        en: 'Madrid, August 2026',
      },
      pdfUrl: 'assets/documents/Diploma_Nanotraining_IA_Adrian_Jimenez.pdf',
      previewImg: 'assets/images/diploma-nanotraining-ia.png',
      downloadName: 'Diploma_Nanotraining_IA_Adrian_Jimenez.pdf',
    },
  },
  {
    degree: {
      es: 'Grado Superior en Desarrollo de Aplicaciones Web (DAW)',
      en: 'Higher National Diploma in Web Application Development (DAW)',
    },
    institution: 'IES Martínez Montañés · Sevilla',
    period: {
      es: '2023 – 2025',
      en: '2023 – 2025',
    },
    status: 'completed',
    description: {
      es: 'Formación técnica superior en ingeniería web Full Stack: arquitectura MVC, principios SOLID, desarrollo backend y frontend, bases de datos relacionales, APIs REST, Docker y metodologías ágiles (Scrum).',
      en: 'Higher technical degree in Full Stack web engineering covering MVC architecture, SOLID principles, backend & frontend frameworks, relational databases, REST APIs, Docker, and Scrum.',
    },
    skills: [
      { name: 'Java', img: 'assets/icons/devicon--java.png' },
      { name: 'Spring Boot', img: 'assets/icons/simple-icons--springboot.png' },
      { name: 'PHP', img: 'assets/icons/material-icon-theme--php-elephant-pink.png' },
      { name: 'Laravel', img: 'assets/icons/logos--laravel.png' },
      { name: 'Angular', img: 'assets/icons/devicon--angular.png' },
      { name: 'JavaScript', img: 'assets/icons/skill-icons--javascript.png' },
      { name: 'MySQL', img: 'assets/icons/logos--mysql.png' },
      { name: 'PL/SQL', img: 'assets/icons/vscode-icons--file-type-plsql.png' },
      { name: 'Docker', img: 'assets/icons/material-icon-theme--docker.png' },
    ],
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'ai',
    featured: true,
    title: {
      es: 'Inteligencia Artificial & Automatización',
      en: 'Artificial Intelligence & Automation',
    },
    subtitle: {
      es: 'Uso práctico de IA en ingeniería de software, integración de APIs y automatización de procesos',
      en: 'Practical AI in software engineering, API integration, and intelligent workflow automation',
    },
    skills: [
      { name: 'IA Aplicada & LLMs', badgeText: 'AI' },
      { name: 'Desarrollo asistido por IA', badgeText: 'AI' },
      { name: 'Prompt Engineering', badgeText: 'PE' },
      { name: 'Automatización de procesos', badgeText: 'AU' },
      { name: 'Pipelines ETL & CRON', badgeText: 'ET' },
      { name: 'APIs REST', img: 'assets/icons/dashicons--rest-api.png' },
      { name: 'Docker', img: 'assets/icons/material-icon-theme--docker.png' },
    ],
  },
  {
    id: 'frontend',
    title: { es: 'Frontend', en: 'Frontend' },
    subtitle: {
      es: 'Interfaces modernas, rápidas y accesibles',
      en: 'Modern, fast, and responsive interfaces',
    },
    skills: [
      { name: 'React.js', img: 'assets/icons/devicon--react.png' },
      { name: 'Angular', img: 'assets/icons/devicon--angular.png' },
      { name: 'TypeScript', img: 'assets/icons/skill-icons--typescript.png' },
      { name: 'JavaScript', img: 'assets/icons/skill-icons--javascript.png' },
      { name: 'Tailwind CSS', img: 'assets/icons/devicon--tailwindcss.png' },
      { name: 'Bootstrap', img: 'assets/icons/devicon--bootstrap.png' },
      { name: 'HTML5', img: 'assets/icons/skill-icons--html.png' },
      { name: 'CSS3', img: 'assets/icons/skill-icons--css.png' },
    ],
  },
  {
    id: 'backend',
    title: { es: 'Backend & APIs', en: 'Backend & APIs' },
    subtitle: {
      es: 'Servicios robustos, integraciones y seguridad',
      en: 'Reliable services, integrations, and auth',
    },
    skills: [
      { name: 'Node.js', img: 'assets/icons/akar-icons--node-fill.png' },
      { name: 'Java', img: 'assets/icons/devicon--java.png' },
      { name: 'Spring Boot', img: 'assets/icons/simple-icons--springboot.png' },
      { name: 'PHP', img: 'assets/icons/material-icon-theme--php-elephant-pink.png' },
      { name: 'Laravel', img: 'assets/icons/logos--laravel.png' },
      { name: 'APIs REST', img: 'assets/icons/dashicons--rest-api.png' },
      { name: 'JSON', badgeText: '{}' },
      { name: 'OAuth', img: 'assets/icons/cbi--oauth.png' },
    ],
  },
  {
    id: 'databases',
    title: { es: 'Bases de datos', en: 'Databases' },
    subtitle: {
      es: 'Modelado relacional, NoSQL y consultas avanzadas',
      en: 'Relational modeling, NoSQL, and querying',
    },
    skills: [
      { name: 'MongoDB', img: 'assets/icons/vscode-icons--file-type-mongo.png' },
      { name: 'MySQL', img: 'assets/icons/logos--mysql.png' },
      { name: 'SQLite', img: 'assets/icons/skill-icons--sqlite.png' },
      { name: 'SQL', img: 'assets/icons/vscode-icons--file-type-sql.png' },
      { name: 'PL/SQL', img: 'assets/icons/vscode-icons--file-type-plsql.png' },
      { name: 'ORMs', img: 'assets/icons/catppuccin--folder-drizzle-orm.png' },
    ],
  },
  {
    id: 'tools',
    title: { es: 'Herramientas & Entorno', en: 'Tools & Workflow' },
    subtitle: {
      es: 'Control de versiones, contenedores y testing de APIs',
      en: 'Version control, containers, and API testing',
    },
    skills: [
      { name: 'Git', img: 'assets/icons/skill-icons--git.png' },
      { name: 'Docker', img: 'assets/icons/material-icon-theme--docker.png' },
      { name: 'Linux', img: 'assets/icons/flat-color-icons--linux.png' },
      { name: 'Postman', img: 'assets/icons/devicon--postman.png' },
      { name: 'Bruno', img: 'assets/icons/devicon--bruno.png' },
      { name: 'SourceTree', badgeText: 'ST' },
      { name: 'NoSQLBooster', badgeText: 'NB' },
      { name: 'VS Code', img: 'assets/icons/material-icon-theme--vscode.png' },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    title: 'GymTrack',
    category: { es: 'Full Stack · PWA', en: 'Full Stack · PWA' },
    imgUrl: 'assets/images/gymtrack.png',
    github: 'https://github.com/AdrianJJim/gym-tracker',
    demoUrl: 'https://gym-tracker-psi-smoky.vercel.app/demo',
    description: {
      es: 'Aplicación web PWA mobile-first para planificar rutinas de entrenamiento, comidas, macronutrientes y déficit calórico con gráficos en tiempo real, multiusuario con Supabase (RLS) e importación/exportación completa a Excel (.xlsx).',
      en: 'Mobile-first PWA to track weekly workouts, meal plans, macronutrients, and caloric deficit with real-time charts, multi-user authentication via Supabase (RLS), and full Excel (.xlsx) import/export.',
    },
    highlights: {
      es: [
        'PWA interactiva en React, TypeScript y Tailwind CSS',
        'Supabase (Auth + RLS), gráficas Recharts y Excel (.xlsx)',
      ],
      en: [
        'Interactive PWA built with React, TypeScript & Tailwind CSS',
        'Supabase (Auth + RLS), Recharts analytics & Excel (.xlsx)',
      ],
    },
    skills: [
      { name: 'React.js', img: 'assets/icons/devicon--react.png' },
      { name: 'TypeScript', img: 'assets/icons/skill-icons--typescript.png' },
      { name: 'Tailwind CSS', img: 'assets/icons/devicon--tailwindcss.png' },
      { name: 'Supabase', badgeText: 'SB' },
      { name: 'Recharts', badgeText: 'RC' },
      { name: 'ExcelJS', badgeText: 'XL' },
    ],
  },
  {
    title: 'BikeTrack',
    category: { es: 'Full Stack · Gestión', en: 'Full Stack · Management' },
    imgUrl: 'assets/images/biketrack.png',
    github: 'https://github.com/AdrianJJim/BikeTrack',
    description: {
      es: 'Aplicación integral de gestión para concesionarios especializados en la venta de motocicletas: inventario, clientes y seguimiento comercial con backend Spring Boot y base de datos SQL.',
      en: 'End-to-end dealership management application for motorcycle retailers, handling inventory, clients, and sales workflows with a Spring Boot backend and SQL database.',
    },
    highlights: {
      es: ['Arquitectura MVC con Spring Boot', 'Persistencia relacional con SQL/PL-SQL y ORM'],
      en: ['MVC architecture with Spring Boot', 'Relational persistence with SQL/PL-SQL & ORM'],
    },
    skills: [
      { name: 'Spring Boot', img: 'assets/icons/simple-icons--springboot.png' },
      { name: 'Java', img: 'assets/icons/devicon--java.png' },
      { name: 'Tailwind CSS', img: 'assets/icons/devicon--tailwindcss.png' },
      { name: 'JavaScript', img: 'assets/icons/skill-icons--javascript.png' },
      { name: 'SQL', img: 'assets/icons/vscode-icons--file-type-sql.png' },
      { name: 'PL/SQL', img: 'assets/icons/vscode-icons--file-type-plsql.png' },
    ],
  },
  {
    title: 'API Aggregator',
    category: { es: 'Backend · API REST', en: 'Backend · REST API' },
    imgUrl: 'assets/images/apiAggregator.png',
    github: 'https://github.com/AdrianJJim/springboot-api-aggregator',
    description: {
      es: 'Servicio backend en Java y Spring Boot que consume y unifica múltiples APIs públicas de información sobre ciudades para exponer una única API REST limpia, estructurada y lista para consumo.',
      en: 'Java and Spring Boot backend service that consumes and merges multiple public city APIs, exposing a single clean, normalized REST API ready for client consumption.',
    },
    highlights: {
      es: ['Orquestación de múltiples APIs externas', 'Diseño de endpoints REST limpios y testeados'],
      en: ['Multi-source external API orchestration', 'Clean, well-tested REST endpoint design'],
    },
    skills: [
      { name: 'Java', img: 'assets/icons/devicon--java.png' },
      { name: 'Spring Boot', img: 'assets/icons/simple-icons--springboot.png' },
      { name: 'APIs REST', img: 'assets/icons/dashicons--rest-api.png' },
      { name: 'Postman', img: 'assets/icons/devicon--postman.png' },
    ],
  },
  {
    title: 'My Investors',
    category: { es: 'Web App · Finanzas', en: 'Web App · Finance' },
    imgUrl: 'assets/images/myinvestors.jpg',
    github: 'https://github.com/AdrianJJim/my_investors',
    description: {
      es: 'Aplicación web CRUD desarrollada con Laravel, PHP y SQL para la gestión y seguimiento de inversiones financieras, diseñada priorizando claridad de datos y experiencia de usuario (UX).',
      en: 'Full CRUD web application built with Laravel, PHP, and SQL to track and manage financial investments with a focus on data clarity and user experience (UX).',
    },
    highlights: {
      es: ['CRUD completo sobre stack LAMP/Laravel', 'Enfoque en claridad visual y UX'],
      en: ['Complete CRUD built on Laravel/LAMP stack', 'Focused on visual clarity and UX'],
    },
    skills: [
      { name: 'Laravel', img: 'assets/icons/logos--laravel.png' },
      { name: 'PHP', img: 'assets/icons/material-icon-theme--php-elephant-pink.png' },
      { name: 'JavaScript', img: 'assets/icons/skill-icons--javascript.png' },
      { name: 'SQL', img: 'assets/icons/vscode-icons--file-type-sql.png' },
      { name: 'Postman', img: 'assets/icons/devicon--postman.png' },
    ],
  },
];

export function pickText(text: LocalizedText, lang: Language): string {
  return text[lang];
}
