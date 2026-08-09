import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SiteProfiles } from './site-profiles';

describe('SiteProfiles', () => {
  let component: SiteProfiles;
  let fixture: ComponentFixture<SiteProfiles>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SiteProfiles],
    }).compileComponents();

    fixture = TestBed.createComponent(SiteProfiles);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
