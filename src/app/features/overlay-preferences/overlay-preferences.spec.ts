import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OverlayPreferences } from './overlay-preferences';

describe('OverlayPreferences', () => {
  let component: OverlayPreferences;
  let fixture: ComponentFixture<OverlayPreferences>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OverlayPreferences],
    }).compileComponents();

    fixture = TestBed.createComponent(OverlayPreferences);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
