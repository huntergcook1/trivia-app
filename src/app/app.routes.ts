import { Routes } from '@angular/router';
import { Auth } from './auth/auth';
import { Setup } from './setup/setup';
import { Game } from './game/game';
import { Profile } from './profile/profile';
import { authGuard } from './auth-guard';
export const routes: Routes = [
  // Page 1: Login is the first page the user sees (default route)
  { path: 'login', component: Auth },

  // Protected Routes (will add the authentication guard later)
  { path: 'setup', component: Setup, canActivate: [authGuard] },
  { path: 'game', component: Game, canActivate: [authGuard] },
  { path: 'profile', component: Profile, canActivate: [authGuard] },

  // Default redirect: If the user goes to '/', send them to '/login'
  { path: '', redirectTo: 'login', pathMatch: 'full' },

  // Wildcard route: Handle bad URLs
  { path: '**', redirectTo: 'login' }
];