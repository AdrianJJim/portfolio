import { Injectable, signal } from '@angular/core';

export type Language = 'es' | 'en';

@Injectable({ providedIn: 'root' })
export class LanguageService {
  private readonly storageKey = 'portfolio-language';
  readonly language = signal<Language>('es');

  get currentLanguage(): Language {
    return this.language();
  }

  private readonly translations: Record<Language, Record<string, string>> = {
    es: {
      // Navigation
      aboutMe: 'Sobre mí',
      experience: 'Experiencia',
      education: 'Formación',
      skills: 'Stack',
      projects: 'Proyectos',
      contact: 'Contacto',
      downloadCv: 'Descargar CV',
      viewCv: 'Ver CV',
      toggleLanguage: 'Cambiar idioma',
      openMenu: 'Abrir menú',
      closeMenu: 'Cerrar menú',

      // Hero
      availableStatus: 'Disponible para nuevas oportunidades · Presencial, híbrido o remoto',
      roleSubtitle: 'Desarrollador Full Stack · React, Node.js, APIs, Docker & IA',
      heroSummary:
        'Construyo aplicaciones web, APIs REST y entornos con Docker apoyándome en Inteligencia Artificial para automatizar procesos, acelerar entregas y generar impacto real en negocio.',
      contactMe: 'Contactar',
      copyEmail: 'Copiar email',
      emailCopied: 'Email copiado',
      copyPhone: 'Copiar teléfono',
      phoneCopied: 'Teléfono copiado',
      locationLabel: 'Ubicación',
      languagesLabel: 'Idiomas',
      studiesLabel: 'Formación actual',
      mobilityLabel: 'Movilidad',

      // Section headers
      aboutEyebrow: 'Perfil profesional',
      whoIAm: 'Software con impacto real',
      aboutSubtitle:
        'Combino desarrollo Full Stack, APIs REST y Docker con uso práctico de Inteligencia Artificial para resolver problemas concretos de negocio con agilidad.',

      experienceEyebrow: 'Trayectoria profesional',
      experienceTitle: 'Experiencia',
      experienceSubtitle:
        'Experiencia real en entornos de producción construyendo plataformas internas, integraciones empresariales y aplicaciones web.',

      educationEyebrow: 'Formación y certificaciones',
      educationTitle: 'Educación académica',
      educationSubtitle:
        'Formación técnica en desarrollo web complementada con especialización universitaria y certificación en Inteligencia Artificial.',

      skillsEyebrow: 'Competencias técnicas',
      technicalSkills: 'Stack tecnológico',
      skillsSubtitle:
        'Tecnologías, frameworks, bases de datos y herramientas con las que diseño, construyo y despliego soluciones completas.',

      projectsEyebrow: 'Portafolio de código',
      whatBuilt: 'Proyectos destacados',
      projectsSubtitle:
        'Selección de aplicaciones desarrolladas para consolidar arquitectura backend, APIs REST y experiencia de usuario.',

      // Education & Diploma
      inProgress: 'En curso',
      completed: 'Completado',
      certified: 'Certificado',
      viewDiploma: 'Ver diploma',
      openPdf: 'Abrir PDF',
      downloadPdf: 'Descargar PDF',
      closeModal: 'Cerrar',
      diplomaPreviewHint: 'Haz clic para ampliar el certificado',
      certificateDetails: 'Detalles de la certificación',
      duration: 'Duración',
      period: 'Periodo',
      issuer: 'Entidad emisora',

      // Projects & Skills
      viewOnGitHub: 'Ver en GitHub',
      tryDemo: 'Probar demo',
      technologies: 'Stack utilizado',
      highlights: 'Logros clave',

      // Contact & CTA
      getInTouch: 'Hablemos',
      letsWork: '¿Buscas un desarrollador',
      letsWorkAccent: 'Full Stack?',
      ctaDescription:
        'Estoy abierto a incorporarme a equipos donde pueda aportar valor desde el primer día en desarrollo Full Stack, automatización o proyectos con IA.',
      sendEmail: 'Enviar correo',
      callOrWhatsapp: 'Teléfono',
      openToOpportunities: 'Disponibilidad inmediata · Abierto a desplazamiento, cambio de residencia o remoto',

      // Footer
      footerRole: 'Desarrollador Full Stack · React, Node.js, APIs, Docker & IA',
      backToTop: 'Volver arriba',
    },
    en: {
      // Navigation
      aboutMe: 'About',
      experience: 'Experience',
      education: 'Education',
      skills: 'Tech Stack',
      projects: 'Projects',
      contact: 'Contact',
      downloadCv: 'Download CV',
      viewCv: 'View CV',
      toggleLanguage: 'Switch language',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',

      // Hero
      availableStatus: 'Open to new opportunities · On-site, hybrid or remote',
      roleSubtitle: 'Full Stack Developer · React, Node.js, APIs, Docker & AI',
      heroSummary:
        'I build web applications, REST APIs, and Dockerized environments leveraging Artificial Intelligence to automate workflows, accelerate delivery, and drive measurable business impact.',
      contactMe: 'Get in touch',
      copyEmail: 'Copy email',
      emailCopied: 'Email copied',
      copyPhone: 'Copy phone',
      phoneCopied: 'Phone copied',
      locationLabel: 'Location',
      languagesLabel: 'Languages',
      studiesLabel: 'Current degree',
      mobilityLabel: 'Mobility',

      // Section headers
      aboutEyebrow: 'Professional profile',
      whoIAm: 'Software built for real impact',
      aboutSubtitle:
        'Combining Full Stack engineering, REST APIs, and Docker with practical Artificial Intelligence to solve tangible business challenges efficiently.',

      experienceEyebrow: 'Career history',
      experienceTitle: 'Experience',
      experienceSubtitle:
        'Hands-on production experience delivering internal platforms, enterprise ERP integrations, and modern web applications.',

      educationEyebrow: 'Education & certifications',
      educationTitle: 'Academic background',
      educationSubtitle:
        'Software engineering foundation backed by university studies and certified training in Artificial Intelligence.',

      skillsEyebrow: 'Technical capabilities',
      technicalSkills: 'Tech stack',
      skillsSubtitle:
        'Languages, frameworks, databases, and engineering tools I use to architect, build, and ship full-stack software.',

      projectsEyebrow: 'Code portfolio',
      whatBuilt: 'Featured projects',
      projectsSubtitle:
        'Selected personal projects showcasing backend architecture, REST API aggregation, and clean user experiences.',

      // Education & Diploma
      inProgress: 'In progress',
      completed: 'Completed',
      certified: 'Certified',
      viewDiploma: 'View diploma',
      openPdf: 'Open PDF',
      downloadPdf: 'Download PDF',
      closeModal: 'Close',
      diplomaPreviewHint: 'Click to inspect certificate',
      certificateDetails: 'Certification details',
      duration: 'Duration',
      period: 'Period',
      issuer: 'Issuing institution',

      // Projects & Skills
      viewOnGitHub: 'View on GitHub',
      tryDemo: 'Try demo',
      technologies: 'Tech stack',
      highlights: 'Key impact',

      // Contact & CTA
      getInTouch: 'Get in touch',
      letsWork: 'Looking for a',
      letsWorkAccent: 'Full Stack Developer?',
      ctaDescription:
        'I am ready to join an engineering team where I can deliver value from day one across Full Stack development, automation, or AI-driven products.',
      sendEmail: 'Send email',
      callOrWhatsapp: 'Phone',
      openToOpportunities: 'Available immediately · Open to relocation, travel or remote',

      // Footer
      footerRole: 'Full Stack Developer · React, Node.js, APIs, Docker & AI',
      backToTop: 'Back to top',
    },
  };

  constructor() {
    if (typeof localStorage !== 'undefined') {
      const storedLanguage = localStorage.getItem(this.storageKey) as Language | null;
      if (storedLanguage === 'es' || storedLanguage === 'en') {
        this.language.set(storedLanguage);
      }
    }
    this.syncDocumentLang();
  }

  setLanguage(language: Language): void {
    this.language.set(language);
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(this.storageKey, language);
    }
    this.syncDocumentLang();
  }

  toggleLanguage(): void {
    this.setLanguage(this.language() === 'es' ? 'en' : 'es');
  }

  t(key: string): string {
    return this.translations[this.language()][key] ?? key;
  }

  private syncDocumentLang(): void {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = this.language();
    }
  }
}
