import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CardCompanyGraphics } from './card-company-graphics';

describe('CardCompanyGraphics', () => {
  let component: CardCompanyGraphics;
  let fixture: ComponentFixture<CardCompanyGraphics>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CardCompanyGraphics]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CardCompanyGraphics);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
