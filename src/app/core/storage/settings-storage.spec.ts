import { TestBed } from '@angular/core/testing';

import { SettingsStorage } from './settings-storage';

describe('SettingsStorage', () => {
  let service: SettingsStorage;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SettingsStorage);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
