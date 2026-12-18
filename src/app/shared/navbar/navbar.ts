import { Component, HostListener, signal } from '@angular/core';
import { Language, LanguageService } from '../../core/language.service';
import { PROFILE } from '../../core/portfolio.data';

interface NavLink {
  id: string;
  key: string;
}

@Component({
  selector: 'app-navbar',
  imports: [],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss',
})
export class Navbar {
  readonly profile = PROFILE;
  readonly isMenuOpen = signal(false);
  readonly isScrolled = signal(false);
  readonly activeSection = signal<string>('inicio');

  readonly navLinks: NavLink[] = [
    { id: 'sobre-mi', key: 'aboutMe' },
    { id: 'experiencia', key: 'experience' },
    { id: 'formacion', key: 'education' },
    { id: 'habilidades', key: 'skills' },
    { id: 'proyectos', key: 'projects' },
    { id: 'contacto', key: 'contact' },
  ];

  constructor(public languageService: LanguageService) {}

  @HostListener('window:scroll')
  onScroll(): void {
    const scrollY = window.scrollY || window.pageYOffset;
    this.isScrolled.set(scrollY > 24);

    let current = 'inicio';
    for (const link of this.navLinks) {
      const el = document.getElementById(link.id);
      if (el) {
        const rect = el.getBoundingClientRect();
        if (rect.top <= 160) {
          current = link.id;
        }
      }
    }
    this.activeSection.set(current);
  }

  toggleMenu(): void {
    this.isMenuOpen.update((open) => !open);
  }

  closeMenu(): void {
    this.isMenuOpen.set(false);
  }

  setLanguage(lang: Language): void {
    this.languageService.setLanguage(lang);
  }

  toggleLanguage(): void {
    this.languageService.toggleLanguage();
  }

  navigateToSection(event: Event, sectionId: string): void {
    event.preventDefault();
    this.closeMenu();

    const section = document.getElementById(sectionId);
    if (!section) return;

    const offset = 84;
    const top = section.getBoundingClientRect().top + window.scrollY - offset;

    window.scrollTo({
      top,
      behavior: 'smooth',
    });

    history.replaceState(null, '', `#${sectionId}`);
  }
}
