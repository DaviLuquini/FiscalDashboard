import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FiscalizationSkeleton } from './fiscalization-skeleton';

describe('FiscalizationSkeleton', () => {
  let component: FiscalizationSkeleton;
  let fixture: ComponentFixture<FiscalizationSkeleton>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FiscalizationSkeleton]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FiscalizationSkeleton);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
