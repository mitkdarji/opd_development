import { Component, OnInit } from '@angular/core';
import { DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ApiService, errMsg } from '../services/api.service';
import { Appointment, Doctor, Patient } from '../models/models';

@Component({
  selector: 'app-appointments',
  standalone: true,
  imports: [FormsModule, DatePipe, RouterLink],
  template: `
    <div class="card">
      <h2>Book Appointment</h2>
      @if (msg) { <div class="msg" [class.ok]="!isErr" [class.err]="isErr">{{ msg }}</div> }
      <form #f="ngForm" (ngSubmit)="book(f)">
        <label>Patient
          <select name="patientId" [(ngModel)]="patientId" required>
            <option [ngValue]="null" disabled>Select patient</option>
            @for (p of patients; track p.id) { <option [ngValue]="p.id">{{ p.name }} ({{ p.phone }})</option> }
          </select>
        </label>
        <label>Doctor
          <select name="doctorId" [(ngModel)]="doctorId" required>
            <option [ngValue]="null" disabled>Select doctor</option>
            @for (d of doctors; track d.id) { <option [ngValue]="d.id">{{ d.name }} - {{ d.specialization }}</option> }
          </select>
        </label>
        <label>Date &amp; time <input name="time" type="datetime-local" [(ngModel)]="time" required></label>
        <button [disabled]="f.invalid">Book</button>
      </form>
    </div>

    <div class="card">
      <h2>Today's Appointments</h2>
      <table>
        <tr><th>Time</th><th>Patient</th><th>Doctor</th><th>Status</th><th></th></tr>
        @for (a of today; track a.id) {
          <tr>
            <td>{{ a.appointmentTime | date:'shortTime' }}</td>
            <td>{{ a.patient.name }}</td>
            <td>{{ a.doctor.name }}</td>
            <td><span class="badge" [class]="'badge ' + a.status">{{ a.status }}</span></td>
            <td>@if (a.status === 'BOOKED') { <a [routerLink]="['/consultation', a.id]">Consult</a> }</td>
          </tr>
        } @empty { <tr><td colspan="5" class="muted">No appointments today</td></tr> }
      </table>
    </div>
  `
})
export class AppointmentsComponent implements OnInit {
  patients: Patient[] = [];
  doctors: Doctor[] = [];
  today: Appointment[] = [];
  patientId: number | null = null;
  doctorId: number | null = null;
  time = '';
  msg = '';
  isErr = false;

  constructor(private api: ApiService) {}

  ngOnInit() {
    this.api.listPatients().subscribe(r => this.patients = r);
    this.api.listDoctors().subscribe(r => this.doctors = r);
    this.loadToday();
  }

  loadToday() { this.api.todaysAppointments().subscribe(r => this.today = r); }

  book(f: any) {
    this.api.bookAppointment({ patientId: this.patientId!, doctorId: this.doctorId!, appointmentTime: this.time })
      .subscribe({
        next: a => {
          this.msg = `Booked ${a.patient.name} with ${a.doctor.name}`; this.isErr = false;
          f.resetForm({ patientId: null, doctorId: null }); this.loadToday();
        },
        error: e => { this.msg = errMsg(e); this.isErr = true; }
      });
  }
}
