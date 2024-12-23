import { TestBed } from '@angular/core/testing';

import { WorldbankapiService } from './worldbankapi.service';

describe('WorldbankapiService', () => {
  let service: WorldbankapiService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(WorldbankapiService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
