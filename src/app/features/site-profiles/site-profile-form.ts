import { Component, inject, output } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { SiteProfile } from '../../../shared/models/site-profile';

@Component({
  selector: 'app-site-profile-form',
  imports: [ReactiveFormsModule],
  templateUrl: './site-profile-form.html',
})
export class SiteProfileForm {
  private readonly formBuilder = inject(FormBuilder);

  readonly add = output<SiteProfile>();

  readonly form = this.formBuilder.nonNullable.group({
    name: ['', Validators.required],
    urlPattern: ['', Validators.required],
    minImageWidthPx: [600, [Validators.required, Validators.min(1)]],
    minImageHeightPx: [800, [Validators.required, Validators.min(1)]],
  });

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.add.emit({ id: crypto.randomUUID(), ...this.form.getRawValue() });
    this.form.reset({ name: '', urlPattern: '', minImageWidthPx: 600, minImageHeightPx: 800 });
  }
}
