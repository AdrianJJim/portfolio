import { Component } from '@angular/core';
import { LanguageService } from '../../core/language.service';
import { EXPERIENCES, ExperienceItem } from '../../core/portfolio.data';

@Component({
  selector: 'app-long-card',
  imports: [],
  templateUrl: './long-card.html',
  styleUrl: './long-card.scss',
})
export class LongCard {
  readonly experiences: ExperienceItem[] = EXPERIENCES;

  constructor(public languageService: LanguageService) {}
}
