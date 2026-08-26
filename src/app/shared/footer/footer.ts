import { Component, Input } from '@angular/core';
import { LanguageService } from '../../core/language.service';

@Component({
  selector: 'app-footer',
  imports: [],
  templateUrl: './footer.html',
  styleUrl: './footer.scss'
})
export class Footer {
  @Input() title!: string;
  @Input() description!: string;

  constructor(public languageService: LanguageService) {}
}
