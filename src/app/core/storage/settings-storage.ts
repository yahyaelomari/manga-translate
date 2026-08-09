import { Injectable } from '@angular/core';
import { SiteProfile } from '../../../shared/models/site-profile';
import { UserSettings } from '../../../shared/models/user-settings';

const USER_SETTINGS_KEY = 'userSettings';
const SITE_PROFILES_KEY = 'siteProfiles';

// What a brand new install starts with, before you've touched the options page
const DEFAULT_USER_SETTINGS: UserSettings = {
  targetLanguages: [],
  overlayEnabled: true,
};

// Reads and writes the options page's settings via chrome.storage.sync, so they follow you across signed-in browsers
@Injectable({
  providedIn: 'root',
})
export class SettingsStorage {
  async getUserSettings(): Promise<UserSettings> {
    const result = await chrome.storage.sync.get({ [USER_SETTINGS_KEY]: DEFAULT_USER_SETTINGS });
    return result[USER_SETTINGS_KEY] as UserSettings;
  }

  async setUserSettings(settings: UserSettings): Promise<void> {
    await chrome.storage.sync.set({ [USER_SETTINGS_KEY]: settings });
  }

  async getSiteProfiles(): Promise<SiteProfile[]> {
    const result = await chrome.storage.sync.get({ [SITE_PROFILES_KEY]: [] as SiteProfile[] });
    return result[SITE_PROFILES_KEY] as SiteProfile[];
  }

  async setSiteProfiles(profiles: SiteProfile[]): Promise<void> {
    await chrome.storage.sync.set({ [SITE_PROFILES_KEY]: profiles });
  }
}
