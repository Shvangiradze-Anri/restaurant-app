import { TestBed } from '@angular/core/testing';

// 1. Change 'Api' to 'ApiService' to match your actual service class
import { ApiService } from './api';

describe('ApiService', () => {
  let service: ApiService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      // 2. Since it's a service, you usually don't need to add it to 'providers'
      // if it has { providedIn: 'root' }, but it doesn't hurt.
    });
    service = TestBed.inject(ApiService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
