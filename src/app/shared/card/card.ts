import { Component } from '@angular/core';
import { LanguageService } from '../../core/language.service';
import { PROJECTS, ProjectItem } from '../../core/portfolio.data';

@Component({
  selector: 'app-card',
  imports: [],
  templateUrl: './card.html',
  styleUrls: ['./card.scss'],
})
export class Card {
  readonly projects: ProjectItem[] = PROJECTS;

  constructor(public languageService: LanguageService) {}
}
