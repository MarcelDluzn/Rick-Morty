import { Injectable, signal } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  currentUser = signal<string | null>(localStorage.getItem('user'));

  constructor(private router: Router) {}

  login(username: string) {
    localStorage.setItem('user', username);
    this.currentUser.set(username);
    this.router.navigate(['/favorites']);
  }

  logout() {
    localStorage.removeItem('user');
    this.currentUser.set(null);
    this.router.navigate(['/login']);
  }

  isLoggedIn(): boolean {
    return !!this.currentUser();
  }
}