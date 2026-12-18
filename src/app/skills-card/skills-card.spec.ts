import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideZonelessChangeDetection } from '@angular/core';

import { SkillsCard } from './skills-card';

describe('SkillsCard', () => {
  let component: SkillsCard;
  let fixture: ComponentFixture<SkillsCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SkillsCard],
      providers: [provideZonelessChangeDetection()]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SkillsCard);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
