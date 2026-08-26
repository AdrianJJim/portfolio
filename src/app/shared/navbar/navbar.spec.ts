import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Navbar } from './navbar';

describe('Navbar', () => {
  let component: Navbar;
  let fixture: ComponentFixture<Navbar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Navbar]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Navbar);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should scroll to the selected section', () => {
    const section = document.createElement('section');
    section.id = 'proyectos-personales';

    spyOn(document, 'getElementById').and.returnValue(section);
    spyOn(window, 'scrollTo');
    spyOn(history, 'replaceState');

    const event = new MouseEvent('click', { bubbles: true, cancelable: true });
    component.navigateToSection(event, 'proyectos-personales');

    expect(document.getElementById).toHaveBeenCalledWith('proyectos-personales');
    expect(window.scrollTo).toHaveBeenCalledWith({
      top: jasmine.any(Number),
      behavior: 'smooth'
    });
    expect(history.replaceState).toHaveBeenCalledWith(null, '', '#proyectos-personales');
  });
});
