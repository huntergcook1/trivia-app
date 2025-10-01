import { CanActivateFn, Router, UrlTree } from '@angular/router';
import { inject } from '@angular/core';
import { AuthApi } from './auth-api'; // Adjust path if necessary
import { map, Observable, take } from 'rxjs';

export const authGuard: CanActivateFn = (route, state): Observable<boolean | UrlTree> => {
  // Inject the services
  const authApi = inject(AuthApi);
  const router = inject(Router);

  // Use the user$ observable from your AuthApi service
  return authApi.user$.pipe(
    // Ensure the observable completes after getting the user state once
    take(1),

    // Map the user state to a boolean (or a redirect UrlTree)
    map(user => {
      // If a user object exists (they are logged in), allow access (return true)
      if (user) {
        return true;
      }

      // If no user object exists (they are not logged in), redirect to login
      return router.createUrlTree(['/login']);
    })
  );
};