import { Component, signal } from '@angular/core';
import { LanguageService } from '../../core/language.service';
import { PROFILE } from '../../core/portfolio.data';

@Component({
  selector: 'app-cta',
  imports: [],
  templateUrl: './cta.html',
  styleUrl: './cta.scss',
})
export class Cta {
  readonly profile = PROFILE;
  readonly copiedField = signal<'email' | 'phone' | null>(null);
  private resetTimer: ReturnType<typeof setTimeout> | null = null;

  constructor(public languageService: LanguageService) {}

  async copyToClipboard(value: string, field: 'email' | 'phone'): Promise<void> {
    try {
      if (typeof navigator !== 'undefined' && navigator.clipboard) {
        await navigator.clipboard.writeText(value);
      }
      this.copiedField.set(field);
      if (this.resetTimer) {
        clearTimeout(this.resetTimer);
      }
      this.resetTimer = setTimeout(() => this.copiedField.set(null), 2200);
    } catch {
      // Clipboard API unavailable in restricted context
    }
  }
}
