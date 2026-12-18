import { Component } from '@angular/core';
import { LanguageService } from '../core/language.service';
import { SKILL_CATEGORIES, SkillCategory } from '../core/portfolio.data';

@Component({
  selector: 'app-skills-card',
  imports: [],
  templateUrl: './skills-card.html',
  styleUrl: './skills-card.scss',
})
export class SkillsCard {
  readonly categories: SkillCategory[] = SKILL_CATEGORIES;

  constructor(public languageService: LanguageService) {}
}
