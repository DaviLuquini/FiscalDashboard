import { TestBed } from '@angular/core/testing';

import { FiscalizationService } from './fiscalization-service';

describe('FiscalizationService', () => {
  let service: FiscalizationService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(FiscalizationService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
