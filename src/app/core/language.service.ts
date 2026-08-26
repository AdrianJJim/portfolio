import { Injectable } from '@angular/core';

export type Language = 'es' | 'en';

@Injectable({ providedIn: 'root' })
export class LanguageService {
    currentLanguage: Language = 'es';
    private readonly storageKey = 'portfolio-language';

    private readonly translations: Record<Language, Record<string, string>> = {
        es: {
            idioma: 'Idioma',
            language: 'Idioma',
            aboutMe: 'Sobre mí',
            skills: 'Habilidades',
            experience: 'Experiencia',
            education: 'Educación',
            projects: 'Proyectos',
            contact: 'Contacto',
            whoIAm: 'Quién soy',
            technicalSkills: 'Habilidades técnicas',
            myJourney: 'Mi recorrido',
            whatBuilt: 'Qué he construido',
            aboutText: 'Un poco sobre mí, mi trayectoria y lo que me mueve como desarrollador.',
            aboutParagraph1: '¡Hola! Soy Adrián Jiménez, desarrollador full stack con enfoque en JavaScript (Node.js y React.js) e IA.',
            aboutParagraph2: 'Me considero una persona proactiva y curiosa, siempre buscando nuevos retos y con el hábito de explorar tecnologías emergentes o profundizar en las que ya domino.',
            aboutParagraph3: 'Actualmente estoy buscando una oportunidad en la que pueda aplicar mis habilidades, seguir aprendiendo y crecer en un entorno innovador que me permita aportar valor a través de mi experiencia y pasión por el desarrollo.',
            openToOpportunities: 'Abierto a nuevas oportunidades',
            getInTouch: 'Ponte en contacto',
            letsWorkTogether: 'Trabajemos',
            together: 'juntos',
            contactMe: 'Contáctame',
            viewOnGitHub: 'Ver en GitHub',
            project: 'Proyecto',
            technologies: 'Tecnologías',
            fullStackDeveloper: 'Desarrollador Full Stack',
            footerRole: 'Desarrollador Full Stack',
            frameworks: 'Frameworks',
            languages: 'Lenguajes',
            databases: 'Bases de datos',
            tools: 'Herramientas',
            english: 'Inglés',
            spanish: 'Español',
            current: 'ES',
            toggleLanguage: 'Cambiar idioma',
            technicalStack: 'Stack tecnológico',
        },
        en: {
            idioma: 'Language',
            language: 'Language',
            aboutMe: 'About me',
            skills: 'Skills',
            experience: 'Experience',
            education: 'Education',
            projects: 'Projects',
            contact: 'Contact',
            whoIAm: 'Who I am',
            technicalSkills: 'Technical skills',
            myJourney: 'My journey',
            whatBuilt: 'What I have built',
            aboutText: 'A little bit about me, my background and what drives me as a developer.',
            aboutParagraph1: 'Hi! I am Adrián Jiménez, a full stack developer with a focus on JavaScript (Node.js and React.js) and AI.',
            aboutParagraph2: 'I consider myself a proactive and curious person, always looking for new challenges and with the habit of exploring emerging technologies or deepening my knowledge of those I already master.',
            aboutParagraph3: 'I am currently seeking an opportunity where I can apply my skills, continue learning, and grow in an innovative environment that allows me to bring value through my experience and passion for development.',
            openToOpportunities: 'Open to new opportunities',
            getInTouch: 'Get in touch',
            letsWorkTogether: 'Let\'s Work',
            together: 'Together',
            contactMe: 'Contact me',
            viewOnGitHub: 'View on GitHub',
            project: 'Project',
            technologies: 'Technologies',
            fullStackDeveloper: 'Full Stack Developer',
            footerRole: 'Full Stack Developer',
            frameworks: 'Frameworks',
            languages: 'Languages',
            databases: 'Databases',
            tools: 'Tools',
            english: 'English',
            spanish: 'Spanish',
            current: 'EN',
            toggleLanguage: 'Switch language',
            technicalStack: 'Technical stack',
        }
    };

    constructor() {
        if (typeof localStorage === 'undefined') {
            return;
        }

        const storedLanguage = localStorage.getItem(this.storageKey) as Language | null;
        if (storedLanguage === 'es' || storedLanguage === 'en') {
            this.currentLanguage = storedLanguage;
        }
    }

    setLanguage(language: Language): void {
        this.currentLanguage = language;
        if (typeof localStorage !== 'undefined') {
            localStorage.setItem(this.storageKey, language);
        }
    }

    toggleLanguage(): void {
        this.setLanguage(this.currentLanguage === 'es' ? 'en' : 'es');
    }

    t(key: string): string {
        return this.translations[this.currentLanguage][key] ?? key;
    }
}
