import { NgFor } from '@angular/common';
import { Component, ElementRef, QueryList, ViewChild, ViewChildren } from '@angular/core';
import { LanguageService } from '../core/language.service';

@Component({
  selector: 'app-skills-card',
  imports: [NgFor],
  templateUrl: './skills-card.html',
  styleUrl: './skills-card.scss'
})
export class SkillsCard {

  @ViewChildren('card') cardElements!: QueryList<ElementRef>;
  @ViewChildren('skill') skillElements!: QueryList<ElementRef>;

  constructor(public languageService: LanguageService) {}

  get cards() {
    const isEnglish = this.languageService.currentLanguage === 'en';

    return [
      {
        title: isEnglish ? 'Frameworks' : 'Frameworks',
        skills: [
          { name: 'React.JS', img: 'assets/icons/devicon--react.png' },
          { name: 'Node.JS', img: 'assets/icons/akar-icons--node-fill.png' },
          { name: 'Spring Boot', img: 'assets/icons/simple-icons--springboot.png' },
          { name: 'Laravel', img: 'assets/icons/logos--laravel.png' },
          { name: 'Angular', img: 'assets/icons/devicon--angular.png' },
          { name: 'Bootstrap', img: 'assets/icons/devicon--bootstrap.png' },
          { name: 'Tailwind CSS', img: 'assets/icons/devicon--tailwindcss.png' }
        ]
      },
      {
        title: isEnglish ? 'Languages' : 'Lenguajes',
        skills: [
          { name: 'Java', img: 'assets/icons/devicon--java.png' },
          { name: 'PHP', img: 'assets/icons/material-icon-theme--php-elephant-pink.png' },
          { name: 'JavaScript', img: 'assets/icons/skill-icons--javascript.png' },
          { name: 'TypeScript', img: 'assets/icons/skill-icons--typescript.png' },
          { name: 'HTML', img: 'assets/icons/skill-icons--html.png' },
          { name: 'CSS', img: 'assets/icons/skill-icons--css.png' }
        ]
      },
      {
        title: isEnglish ? 'Databases' : 'Bases de datos',
        skills: [
          { name: 'MySQL', img: 'assets/icons/logos--mysql.png' },
          { name: 'SQL', img: 'assets/icons/vscode-icons--file-type-sql.png' },
          { name: 'SQLite', img: 'assets/icons/skill-icons--sqlite.png' },
          { name: 'PL/SQL', img: 'assets/icons/vscode-icons--file-type-plsql.png' },
          { name: 'MongoDB', img: 'assets/icons/vscode-icons--file-type-mongo.png' },
          { name: 'ORMs', img: 'assets/icons/catppuccin--folder-drizzle-orm.png' }
        ]
      },
      {
        title: isEnglish ? 'Tools' : 'Herramientas',
        skills: [
          { name: 'Git', img: 'assets/icons/skill-icons--git.png' },
          { name: 'Docker', img: 'assets/icons/material-icon-theme--docker.png' },
          { name: 'Linux', img: 'assets/icons/flat-color-icons--linux.png' },
          { name: 'VSCode', img: 'assets/icons/material-icon-theme--vscode.png' },
          { name: 'NetBeans', img: 'assets/icons/devicon--netbeans.png' },
          { name: 'LAMP', img: 'assets/icons/mage--stack-fill.png' },
          { name: 'Postman', img: 'assets/icons/devicon--postman.png' },
          { name: 'Bruno', img: 'assets/icons/devicon--bruno.png' },
        ]
      }
    ];
  }

  @ViewChild('revealElement') revealElement!: ElementRef;

  ngAfterViewInit(): void {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            this.revealElement.nativeElement.classList.add('reveal-active');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    observer.observe(this.revealElement.nativeElement);
  }

}
