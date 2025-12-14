import { TestBed } from '@angular/core/testing';

import { Donservice } from './donservice';

describe('Donservice', () => {
  let service: Donservice;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Donservice);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
