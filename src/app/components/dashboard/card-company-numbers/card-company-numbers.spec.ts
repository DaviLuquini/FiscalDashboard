import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CardCompanyNumbers } from './card-company-numbers';

describe('CardCompanyNumbers', () => {
  let component: CardCompanyNumbers;
  let fixture: ComponentFixture<CardCompanyNumbers>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CardCompanyNumbers]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CardCompanyNumbers);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
