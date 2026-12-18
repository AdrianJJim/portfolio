import { Component } from '@angular/core';
import { LanguageService } from '../../core/language.service';
import { PROFILE } from '../../core/portfolio.data';

@Component({
  selector: 'app-about-me',
  imports: [],
  templateUrl: './about-me.html',
  styleUrl: './about-me.scss',
})
export class AboutMe {
  readonly profile = PROFILE;

  constructor(public languageService: LanguageService) {}

  get paragraphs(): string[] {
    return this.profile.aboutParagraphs[this.languageService.language()];
  }

  get focusAreas(): string[] {
    return this.profile.focusAreas[this.languageService.language()];
  }

  get languages() {
    return this.profile.languages[this.languageService.language()];
  }

  get mobility(): string[] {
    return this.profile.mobility[this.languageService.language()];
  }

  get location(): string {
    return this.profile.location[this.languageService.language()];
  }
}
