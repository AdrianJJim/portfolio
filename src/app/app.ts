import { Component, HostListener, signal } from '@angular/core';
import { Navbar } from './shared/navbar/navbar';
import { Footer } from './shared/footer/footer';
import { Card } from './shared/card/card';
import { LongCard } from './shared/long-card/long-card';
import { SkillsCard } from './skills-card/skills-card';
import { AboutMe } from './shared/about-me/about-me';
import { Cta } from './shared/cta/cta';
import { LanguageService } from './core/language.service';

@Component({
  selector: 'app-root',
  imports: [Navbar, Footer, Card, LongCard, SkillsCard, AboutMe, Cta],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('portfolio');

  showScrollTopButton = false;

  constructor(public languageService: LanguageService) {}

  @HostListener('window:scroll', [])
  onWindowScroll() {
    this.showScrollTopButton = window.pageYOffset > 200;
  }

  scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

}
