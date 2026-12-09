import { Routes } from '@angular/router';
import { LoginComponent } from './pages/login.component';
import { PatientsComponent } from './pages/patients.component';
import { AppointmentsComponent } from './pages/appointments.component';
import { ConsultationComponent } from './pages/consultation.component';
import { ReportsComponent } from './pages/reports.component';
import { authGuard } from './services/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'patients', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'patients', component: PatientsComponent, canActivate: [authGuard] },
  { path: 'appointments', component: AppointmentsComponent, canActivate: [authGuard] },
  { path: 'consultation', component: ConsultationComponent, canActivate: [authGuard] },
  { path: 'consultation/:appointmentId', component: ConsultationComponent, canActivate: [authGuard] },
  { path: 'reports', component: ReportsComponent, canActivate: [authGuard] },
  { path: '**', redirectTo: 'patients' }
];
