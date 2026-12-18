import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideZonelessChangeDetection } from '@angular/core';
import { Education } from './education';

describe('Education', () => {
  let component: Education;
  let fixture: ComponentFixture<Education>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Education],
      providers: [provideZonelessChangeDetection()],
    }).compileComponents();

    fixture = TestBed.createComponent(Education);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should open and close the Nanotraining AI diploma modal', () => {
    const nanoCourse = component.educations.find((e) => Boolean(e.diploma));
    expect(nanoCourse?.diploma).toBeDefined();

    component.openDiploma(nanoCourse!.diploma!);
    fixture.detectChanges();
    expect(component.activeDiploma()).toEqual(nanoCourse!.diploma!);

    component.closeDiploma();
    fixture.detectChanges();
    expect(component.activeDiploma()).toBeNull();
  });
});
