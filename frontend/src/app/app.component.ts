import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <nav>
      <span class="brand">OPD</span>
      <a routerLink="/patients" routerLinkActive="active">Patients</a>
      <a routerLink="/appointments" routerLinkActive="active">Appointments</a>
      <a routerLink="/consultation" routerLinkActive="active">Consultation</a>
    </nav>
    <main><router-outlet /></main>
  `
})
export class AppComponent {}
