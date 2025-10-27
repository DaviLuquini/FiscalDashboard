import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NextFiscalizations } from './next-fiscalizations';

describe('NextFiscalizations', () => {
  let component: NextFiscalizations;
  let fixture: ComponentFixture<NextFiscalizations>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NextFiscalizations]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NextFiscalizations);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
