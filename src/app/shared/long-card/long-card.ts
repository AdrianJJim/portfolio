import { NgFor, NgStyle } from '@angular/common';
import { Component, ElementRef, QueryList, ViewChildren } from '@angular/core';
import { LanguageService } from '../../core/language.service';

@Component({
  selector: 'app-long-card',
  imports: [NgFor, NgStyle],
  templateUrl: './long-card.html',
  styleUrl: './long-card.scss'
})
export class LongCard {

  @ViewChildren('card') cardElements!: QueryList<ElementRef>;

  constructor(public languageService: LanguageService) { }

  get cards() {
    const isEnglish = this.languageService.currentLanguage === 'en';

    return [
      {
        experience: [{
          sectionTitle: this.languageService.t('experience'),
          title: 'Full Stack Developer',
          company: 'Grupo De Prado',
          description: isEnglish
            ? `--Development of an internal platform for supplier management and automated generation of purchase/sale contracts in PDF using Node.js and PDFKit.

--Implementation of complete CRUD workflows for suppliers and contracts, including registration, validation, rejection, editing, cancellation, and management of partial and complete financial settlements.

--Implementation of application security using OAuth authentication, token-based authorization, and role management.

--Centralisation of employee information by integrating and synchronising data from a3innuva and Primavera ERP through REST APIs, with automated daily synchronisation using CRON jobs.

--Development of ETL processes with Node.js for the automated processing and import of large volumes of farm and plot data into MongoDB.

--Development of a React.js SPA for fast and intuitive operational data consultation, using Tailwind CSS and Bootstrap.

--Experience working with GitFlow and Git for version control, following structured development workflows.
`
            : `--Desarrollo de una plataforma interna para gestión de proveedores y generación automática de contratos de compra/venta en PDF con Node.js y PDFKit.

--Implementación de flujos CRUD completos para proveedores y contratos, incluyendo registro, validación, rechazo, edición, cancelación y gestión de liquidaciones financieras parciales y totales.

--Implementación de seguridad de la aplicación mediante autenticación OAuth, autorización basada en tokens y gestión de roles.

--Centralización de la información de empleados integrando y sincronizando datos de a3innuva y Primavera ERP a través de APIs REST, con sincronización diaria automatizada mediante CRON jobs.

--Desarrollo de procesos ETL con Node.js para el tratamiento e importación automatizada de grandes volúmenes de datos de fincas y parcelas en MongoDB.

--Desarrollo de una SPA con React.js para consulta rápida e intuitiva de datos operativos, usando Tailwind CSS y Bootstrap.

--Experiencia trabajando con GitFlow y Git para control de versiones, siguiendo flujos de desarrollo estructurados.
`,
          skills: [
            { name: 'React.js', img: 'assets/icons/devicon--react.png' },
            { name: 'Node.js', img: 'assets/icons/akar-icons--node-fill.png' },
            { name: 'MongoDB', img: 'assets/icons/vscode-icons--file-type-mongo.png' },
            { name: 'REST APIs', img: 'assets/icons/dashicons--rest-api.png' },
            { name: 'OAuth', img: 'assets/icons/cbi--oauth.png' },
            { name: 'Tailwind CSS', img: 'assets/icons/devicon--tailwindcss.png' },
            { name: 'Bootstrap', img: 'assets/icons/devicon--bootstrap.png' },
            { name: 'Git', img: 'assets/icons/skill-icons--git.png' },
          ],
          type: this.languageService.t('experience')
        }]
      },

      {
        experience: [{
          title: 'Full Stack Developer',
          company: 'Sagatech Servicios Informáticos',

          description: isEnglish
            ? `--Design and development of dynamic websites using Java, JavaScript, HTML5, CSS3, and frameworks such as Spring Boot, optimising user experience (UX) and performance across different devices.

--Development and integration of custom WordPress plugins with PHP, aimed at enhancing functionality and adapting to specific requirements.

--Implementation of a product recommendation system with automated messaging via the WhatsApp API.

--Experience with MySQL databases, API consumption and integration, version control with Git/GitHub, and deployment.

--Focus on best programming practices, scalability, and performance optimisation, applying agile methodologies such as Scrum.
`
            : `--Diseño y desarrollo de páginas web dinámicas con Java, JavaScript, HTML5, CSS3 y frameworks como Spring Boot, optimizando la experiencia de usuario (UX) y el rendimiento en distintos dispositivos.

--Desarrollo e integración de plugins personalizados de WordPress con PHP, orientados a mejorar la funcionalidad y adaptarse a requisitos concretos.

--Implementación de un sistema de recomendación de productos con mensajes automatizados mediante la API de WhatsApp.

--Experiencia con bases de datos MySQL, consumo e integración de APIs, control de versiones con Git/GitHub y despliegues.

--Enfoque en buenas prácticas de programación, escalabilidad y optimización del rendimiento, aplicando metodologías ágiles como Scrum.
`,

          skills: [
            { name: 'Java', img: 'assets/icons/devicon--java.png' },
            { name: 'Spring Boot', img: 'assets/icons/simple-icons--springboot.png' },
            { name: 'JavaScript', img: 'assets/icons/skill-icons--javascript.png' },
            { name: 'HTML', img: 'assets/icons/skill-icons--html.png' },
            { name: 'CSS', img: 'assets/icons/skill-icons--css.png' },
            { name: 'Git', img: 'assets/icons/skill-icons--git.png' },
            { name: 'PHP', img: 'assets/icons/material-icon-theme--php-elephant-pink.png' },
            { name: 'SQL', img: 'assets/icons/vscode-icons--file-type-sql.png' },
          ],

          type: this.languageService.t('experience')
        }]
      },
      {
        experience: [{
          sectionTitle: this.languageService.t('education'),
          title: 'Web Application Development (DAW)',
          company: 'IES Martinez Montañes',
          description: isEnglish
            ? `--Backend programming languages: Java and PHP; frontend: JavaScript.
--Frameworks: SpringBoot, Laravel, Angular.
--Relational databases: SQL and PL/SQL for interaction.
--Markup and styling languages: HTML, CSS, using frameworks such as TailwindCSS and Bootstrap.
--Creation and usage of REST APIs.
--Model-View-Controller (MVC) pattern.
--Version control with Git and GitHub.
--Basic knowledge of Node.js.
--Agile methodologies (SCRUM).
--Using Docker for working in lightweight environments.
--Following best practices and applying SOLID principles.
`
            : `--Lenguajes de programación backend: Java y PHP; frontend: JavaScript.
--Frameworks: SpringBoot, Laravel, Angular.
--Bases de datos relacionales: SQL y PL/SQL para interacción.
--Lenguajes de marcado y estilos: HTML, CSS, usando frameworks como TailwindCSS y Bootstrap.
--Creación y uso de APIs REST.
--Patrón Model-View-Controller (MVC).
--Control de versiones con Git y GitHub.
--Conocimientos básicos de Node.js.
--Metodologías ágiles (SCRUM).
--Uso de Docker para trabajar en entornos ligeros.
--Seguir buenas prácticas y aplicar principios SOLID.
`,
          skills: [
            { name: 'Java', img: 'assets/icons/devicon--java.png' },
            { name: 'Spring Boot', img: 'assets/icons/simple-icons--springboot.png' },
            { name: 'JavaScript', img: 'assets/icons/skill-icons--javascript.png' },
            { name: 'Angular', img: 'assets/icons/devicon--angular.png' },
            { name: 'HTML', img: 'assets/icons/skill-icons--html.png' },
            { name: 'CSS', img: 'assets/icons/skill-icons--css.png' },
            { name: 'Git', img: 'assets/icons/skill-icons--git.png' },
            { name: 'PHP', img: 'assets/icons/material-icon-theme--php-elephant-pink.png' },
            { name: 'Laravel', img: 'assets/icons/logos--laravel.png' },
            { name: 'Bootstrap', img: 'assets/icons/devicon--bootstrap.png' },
            { name: 'TailwindCSS', img: 'assets/icons/devicon--tailwindcss.png' },
            { name: 'MySQL', img: 'assets/icons/logos--mysql.png' },
            { name: 'SQL', img: 'assets/icons/vscode-icons--file-type-sql.png' },
            { name: 'PL/SQL', img: 'assets/icons/vscode-icons--file-type-plsql.png' },
          ],
          type: this.languageService.t('education')
        }]
      }
    ];
  }

  ngAfterViewInit() {
    const cardEls = this.cardElements?.toArray() ?? [];

    if (!('IntersectionObserver' in window)) {
      cardEls.forEach(el => el.nativeElement.classList.add('visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    cardEls.forEach(el => observer.observe(el.nativeElement));
  }


  getDescriptionList(desc: string): string[] {
    return desc.split("--").filter(item => item.trim() !== "");
  }



}
