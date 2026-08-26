import { Component } from '@angular/core';
import { LanguageService } from '../../core/language.service';

@Component({
  selector: 'app-cta',
  imports: [],
  templateUrl: './cta.html',
  styleUrl: './cta.scss'
})
export class Cta {
  constructor(public languageService: LanguageService) {}
}
