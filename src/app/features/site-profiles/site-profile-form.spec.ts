import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SiteProfileForm } from './site-profile-form';

describe('SiteProfileForm', () => {
  let component: SiteProfileForm;
  let fixture: ComponentFixture<SiteProfileForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SiteProfileForm],
    }).compileComponents();

    fixture = TestBed.createComponent(SiteProfileForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
