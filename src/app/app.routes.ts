import { Routes } from '@angular/router';
import { Auth } from './auth/auth';
import { Setup } from './setup/setup';
import { Game } from './game/game';
import { Profile } from './profile/profile';

export const routes: Routes = [
  // Page 1: Login is the first page the user sees (default route)
  { path: 'login', component: Auth },

  // Protected Routes (will add the authentication guard later)
  { path: 'setup', component: Setup },
  { path: 'game', component: Game },
  { path: 'profile', component: Profile },

  // Default redirect: If the user goes to '/', send them to '/login'
  { path: '', redirectTo: 'login', pathMatch: 'full' },

  // Wildcard route: Handle bad URLs
  { path: '**', redirectTo: 'login' }
];