import { Injectable } from '@angular/core';
import { Router, CanActivate } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthorizatedGuard implements CanActivate {

  constructor(
    private router: Router) { }

  canActivate() {
    if (!this.isAuthenticated()) {
      // logged in so return true
      return true;
    }

    // not logged in so redirect to login page
    this.router.navigate(['/login']);
    return false;
  }

  isAuthenticated(): boolean {
    return (this.getCurrentToken() != null);
  };

  getCurrentToken(): string {
    var session = this.getCurrentSession();

    // @ts-ignore
    return (session) ? session : null;
  };

  getCurrentSession(): any {
    // return this.currentSession;
    return localStorage.getItem('userToken');
  }

}
