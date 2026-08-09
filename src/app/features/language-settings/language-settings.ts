import { Component, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SettingsStorage } from '../../core/storage/settings-storage';
import { UserSettings } from '../../../shared/models/user-settings';

@Component({
  selector: 'app-language-settings',
  imports: [FormsModule],
  templateUrl: './language-settings.html',
})
export class LanguageSettings implements OnInit {
  private readonly settingsStorage = inject(SettingsStorage);

  readonly settings = signal<UserSettings | undefined>(undefined);
  newLanguageCode = '';

  ngOnInit(): void {
    this.settingsStorage.getUserSettings().then((settings) => this.settings.set(settings));
  }

  addLanguage(): void {
    const code = this.newLanguageCode.trim().toLowerCase();
    const current = this.settings();
    if (!code || !current || current.targetLanguages.includes(code)) {
      return;
    }

    this.save({ ...current, targetLanguages: [...current.targetLanguages, code] });
    this.newLanguageCode = '';
  }

  removeLanguage(code: string): void {
    const current = this.settings();
    if (!current) {
      return;
    }

    this.save({ ...current, targetLanguages: current.targetLanguages.filter((lang) => lang !== code) });
  }

  private save(settings: UserSettings): void {
    this.settings.set(settings);
    this.settingsStorage.setUserSettings(settings);
  }
}
