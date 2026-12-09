import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthService } from './services/auth.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <nav>
      <span class="brand">OPD Clinic</span>
      @if (auth.loggedIn) {
        <a routerLink="/patients" routerLinkActive="active">Patients</a>
        <a routerLink="/appointments" routerLinkActive="active">Appointments</a>
        <a routerLink="/consultation" routerLinkActive="active">Consultation</a>
        <a routerLink="/reports" routerLinkActive="active">Reports</a>
        <span style="flex:1"></span>
        <span class="user">{{ auth.username }}</span>
        <button class="secondary" (click)="auth.logout()">Logout</button>
      }
    </nav>
    <main><router-outlet /></main>
  `
})
export class AppComponent {
  constructor(public auth: AuthService) {}
}
