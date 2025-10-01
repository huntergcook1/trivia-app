import { Injectable } from '@angular/core';
import { Auth, GoogleAuthProvider, signInWithPopup, user } from '@angular/fire/auth';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthApi {

  // user$ will hold the currently logged-in user state.
  // We subscribe to this observable to know if the user is authenticated.
  public user$: Observable<any>;

  // 1. Inject the AngularFire Auth service
  constructor(private afAuth: Auth) {
    // AngularFire provides a built-in observable to track user authentication state
    this.user$ = user(afAuth);
  }

  /**
   * Logs the user in using Google Sign-In with a popup.
   */
  async googleSignIn() {
    const provider = new GoogleAuthProvider();
    try {
      // Use signInWithPopup for the authentication flow
      await signInWithPopup(this.afAuth, provider);

      // The user is now logged in, and the this.user$ observable will update.
      console.log('Google Sign-In Successful!');
    } catch (error) {
      console.error('Google Sign-In Error:', error);
      // Handle login errors here (e.g., display a message to the user)
    }
  }

  /**
   * Logs the user out.
   */
  async signOut() {
    await this.afAuth.signOut();
  }
}