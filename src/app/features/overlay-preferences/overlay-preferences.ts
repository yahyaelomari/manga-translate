import { Component, OnInit, inject, signal } from '@angular/core';
import { SettingsStorage } from '../../core/storage/settings-storage';
import { UserSettings } from '../../../shared/models/user-settings';

@Component({
  selector: 'app-overlay-preferences',
  imports: [],
  templateUrl: './overlay-preferences.html',
})
export class OverlayPreferences implements OnInit {
  private readonly settingsStorage = inject(SettingsStorage);

  readonly settings = signal<UserSettings | undefined>(undefined);

  ngOnInit(): void {
    this.settingsStorage.getUserSettings().then((settings) => this.settings.set(settings));
  }

  toggleOverlay(): void {
    const current = this.settings();
    if (!current) {
      return;
    }

    const updated = { ...current, overlayEnabled: !current.overlayEnabled };
    this.settings.set(updated);
    this.settingsStorage.setUserSettings(updated);
  }
}
