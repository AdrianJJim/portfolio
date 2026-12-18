import { Component } from '@angular/core';
import { LanguageService } from '../../core/language.service';
import { PROFILE } from '../../core/portfolio.data';

@Component({
  selector: 'app-footer',
  imports: [],
  templateUrl: './footer.html',
  styleUrl: './footer.scss',
})
export class Footer {
  readonly profile = PROFILE;

  constructor(public languageService: LanguageService) {}
}
