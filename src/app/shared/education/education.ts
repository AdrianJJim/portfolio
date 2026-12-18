import { Component, HostListener, signal } from '@angular/core';
import { LanguageService } from '../../core/language.service';
import { DiplomaAsset, EDUCATIONS, EducationItem } from '../../core/portfolio.data';

@Component({
  selector: 'app-education',
  imports: [],
  templateUrl: './education.html',
  styleUrl: './education.scss',
})
export class Education {
  readonly educations: EducationItem[] = EDUCATIONS;
  readonly activeDiploma = signal<DiplomaAsset | null>(null);

  constructor(public languageService: LanguageService) {}

  openDiploma(diploma: DiplomaAsset): void {
    this.activeDiploma.set(diploma);
    if (typeof document !== 'undefined') {
      document.body.style.overflow = 'hidden';
    }
  }

  closeDiploma(): void {
    this.activeDiploma.set(null);
    if (typeof document !== 'undefined') {
      document.body.style.overflow = '';
    }
  }

  @HostListener('document:keydown.escape')
  onEscapeKey(): void {
    if (this.activeDiploma()) {
      this.closeDiploma();
    }
  }

  statusLabel(status: EducationItem['status']): string {
    return this.languageService.t(status);
  }

  statusClasses(status: EducationItem['status']): string {
    switch (status) {
      case 'inProgress':
        return 'border-sky-400/30 bg-sky-500/10 text-sky-300';
      case 'certified':
        return 'border-indigo-400/35 bg-indigo-500/15 text-indigo-200';
      default:
        return 'border-emerald-400/25 bg-emerald-500/10 text-emerald-300';
    }
  }
}
