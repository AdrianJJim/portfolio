import { Component, HostListener, signal } from '@angular/core';
import { Navbar } from './shared/navbar/navbar';
import { Footer } from './shared/footer/footer';
import { Card } from './shared/card/card';
import { LongCard } from './shared/long-card/long-card';
import { Education } from './shared/education/education';
import { SkillsCard } from './skills-card/skills-card';
import { AboutMe } from './shared/about-me/about-me';
import { Cta } from './shared/cta/cta';
import { LanguageService } from './core/language.service';
import { HERO_METRICS, PROFILE } from './core/portfolio.data';

@Component({
  selector: 'app-root',
  imports: [Navbar, Footer, Card, LongCard, Education, SkillsCard, AboutMe, Cta],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly title = signal('portfolio');
  readonly profile = PROFILE;
  readonly heroMetrics = HERO_METRICS;
  readonly showScrollTopButton = signal(false);
  readonly emailCopied = signal(false);

  get coreStack(): string[] {
    const isEs = this.languageService.language() === 'es';
    return [
      isEs ? 'IA Aplicada' : 'Applied AI',
      'React.js',
      'Node.js',
      'APIs REST',
      'Docker',
      'Java / Spring Boot',
      'MongoDB',
      'SQL',
    ];
  }

  private copyTimer: ReturnType<typeof setTimeout> | null = null;

  constructor(public languageService: LanguageService) {}

  @HostListener('window:scroll')
  onWindowScroll(): void {
    this.showScrollTopButton.set((window.scrollY || window.pageYOffset) > 300);
  }

  scrollToTop(): void {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  scrollToContact(event: Event): void {
    event.preventDefault();
    const el = document.getElementById('contacto');
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - 84;
    window.scrollTo({ top, behavior: 'smooth' });
  }

  async copyEmail(): Promise<void> {
    try {
      if (typeof navigator !== 'undefined' && navigator.clipboard) {
        await navigator.clipboard.writeText(this.profile.email);
      }
      this.emailCopied.set(true);
      if (this.copyTimer) clearTimeout(this.copyTimer);
      this.copyTimer = setTimeout(() => this.emailCopied.set(false), 2000);
    } catch {
      // Clipboard unavailable
    }
  }
}
