import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LastFiscalizations } from './last-fiscalizations';

describe('LastFiscalizations', () => {
  let component: LastFiscalizations;
  let fixture: ComponentFixture<LastFiscalizations>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LastFiscalizations]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LastFiscalizations);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
