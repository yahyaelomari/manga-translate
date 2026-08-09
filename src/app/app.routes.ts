import { Routes } from '@angular/router';
import { LanguageSettings } from './features/language-settings/language-settings';
import { OverlayPreferences } from './features/overlay-preferences/overlay-preferences';
import { SiteProfiles } from './features/site-profiles/site-profiles';

export const routes: Routes = [
  { path: '', redirectTo: 'site-profiles', pathMatch: 'full' },
  { path: 'site-profiles', component: SiteProfiles },
  { path: 'languages', component: LanguageSettings },
  { path: 'overlay', component: OverlayPreferences },
];
