import { Component, OnInit, inject, signal } from '@angular/core';
import { SettingsStorage } from '../../core/storage/settings-storage';
import { SiteProfile } from '../../../shared/models/site-profile';
import { SiteProfileForm } from './site-profile-form';

@Component({
  selector: 'app-site-profiles',
  imports: [SiteProfileForm],
  templateUrl: './site-profiles.html',
})
export class SiteProfiles implements OnInit {
  private readonly settingsStorage = inject(SettingsStorage);

  readonly profiles = signal<SiteProfile[]>([]);

  ngOnInit(): void {
    this.settingsStorage.getSiteProfiles().then((profiles) => this.profiles.set(profiles));
  }

  addProfile(profile: SiteProfile): void {
    this.save([...this.profiles(), profile]);
  }

  removeProfile(id: string): void {
    this.save(this.profiles().filter((profile) => profile.id !== id));
  }

  private save(profiles: SiteProfile[]): void {
    this.profiles.set(profiles);
    this.settingsStorage.setSiteProfiles(profiles);
  }
}
