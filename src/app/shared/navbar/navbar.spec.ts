import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideZonelessChangeDetection } from '@angular/core';
import { Navbar } from './navbar';

describe('Navbar', () => {
  let component: Navbar;
  let fixture: ComponentFixture<Navbar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Navbar],
      providers: [provideZonelessChangeDetection()],
    }).compileComponents();

    fixture = TestBed.createComponent(Navbar);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should start with mobile menu closed', () => {
    expect(component.isMenuOpen()).toBeFalse();
  });

  it('should scroll to the selected section', () => {
    const section = document.createElement('section');
    section.id = 'proyectos';

    spyOn(document, 'getElementById').and.returnValue(section);
    const scrollToSpy = spyOn<any>(window, 'scrollTo');
    spyOn(history, 'replaceState');

    const event = new MouseEvent('click', { bubbles: true, cancelable: true });
    component.navigateToSection(event, 'proyectos');

    expect(document.getElementById).toHaveBeenCalledWith('proyectos');
    expect(scrollToSpy).toHaveBeenCalledWith({
      top: jasmine.any(Number),
      behavior: 'smooth',
    });
    expect(history.replaceState).toHaveBeenCalledWith(null, '', '#proyectos');
  });
});
