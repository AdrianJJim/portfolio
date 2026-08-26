import { NgClass, NgIf } from '@angular/common';
import { Component, Input } from '@angular/core';
import { LanguageService } from '../../core/language.service';

@Component({
  selector: 'app-navbar',
  imports: [NgClass, NgIf],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss'
})
export class Navbar {
  @Input() title!: string;
  @Input() description!: string;

  isMenuOpen = true;

  constructor(public languageService: LanguageService) {}

  toggleMenu() {
    this.isMenuOpen = !this.isMenuOpen;
  }

  toggleLanguage(): void {
    this.languageService.toggleLanguage();
  }

  navigateToSection(event: Event, sectionId: string) {
    event.preventDefault();
    this.isMenuOpen = window.innerWidth >= 768;

    const section = document.getElementById(sectionId);
    if (!section) return;

    const offset = 96;
    const top = section.getBoundingClientRect().top + window.scrollY - offset;

    window.scrollTo({
      top,
      behavior: 'smooth'
    });

    history.replaceState(null, '', `#${sectionId}`);
  }
}
