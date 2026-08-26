import { Component } from '@angular/core';
import { LanguageService } from '../../core/language.service';

@Component({
  selector: 'app-about-me',
  imports: [],
  templateUrl: './about-me.html',
  styleUrl: './about-me.scss'
})
export class AboutMe {
  constructor(public languageService: LanguageService) {}
}
