import { Component, OnInit } from '@angular/core';
import { DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { ApiService, errMsg } from '../services/api.service';
import { Appointment, Consultation, Patient } from '../models/models';

@Component({
  selector: 'app-consultation',
  standalone: true,
  imports: [FormsModule, DatePipe],
  template: `
    <div class="card">
      <h2>Consultation</h2>
      @if (msg) { <div class="msg" [class.ok]="!isErr" [class.err]="isErr">{{ msg }}</div> }
      <label>Select appointment (today, pending)
        <select [ngModel]="apptId" (ngModelChange)="pick($event)" name="appt">
          <option [ngValue]="null">-- choose --</option>
          @for (a of pending; track a.id) {
            <option [ngValue]="a.id">{{ a.appointmentTime | date:'shortTime' }} - {{ a.patient.name }} ({{ a.doctor.name }})</option>
          }
        </select>
      </label>

      @if (selected) {
        <p><b>{{ selected.patient.name }}</b>, {{ selected.patient.age }} / {{ selected.patient.gender }}
           &mdash; {{ selected.doctor.name }}</p>
        <form #f="ngForm" (ngSubmit)="complete()">
          <label>Blood pressure <input name="bp" [(ngModel)]="bp" placeholder="120/80"></label>
          <label>Temperature (°F) <input name="temp" type="number" step="0.1" [(ngModel)]="temp"></label>
          <label style="flex:1 1 100%">Notes <textarea name="notes" rows="3" [(ngModel)]="notes"></textarea></label>
          <button>Mark Consultation Complete</button>
        </form>
      }
    </div>

    <div class="card">
      <h2>Completed Consultations by Patient</h2>
      <label>Patient
        <select [ngModel]="patientId" (ngModelChange)="loadHistory($event)" name="hp">
          <option [ngValue]="null">-- choose --</option>
          @for (p of patients; track p.id) { <option [ngValue]="p.id">{{ p.name }} ({{ p.phone }})</option> }
        </select>
      </label>
      @if (patientId) {
        <table>
          <tr><th>Completed</th><th>Doctor</th><th>BP</th><th>Temp</th><th>Notes</th></tr>
          @for (c of history; track c.id) {
            <tr>
              <td>{{ c.completedAt | date:'medium' }}</td><td>{{ c.appointment.doctor.name }}</td>
              <td>{{ c.bloodPressure }}</td><td>{{ c.temperature }}</td><td>{{ c.notes }}</td>
            </tr>
          } @empty { <tr><td colspan="5" class="muted">No completed consultations</td></tr> }
        </table>
      }
    </div>
  `
})
export class ConsultationComponent implements OnInit {
  pending: Appointment[] = [];
  patients: Patient[] = [];
  history: Consultation[] = [];
  selected: Appointment | null = null;
  apptId: number | null = null;
  patientId: number | null = null;
  bp = ''; temp: number | null = null; notes = '';
  msg = ''; isErr = false;

  constructor(private api: ApiService, private route: ActivatedRoute) {}

  ngOnInit() {
    this.api.listPatients().subscribe(r => this.patients = r);
    this.api.todaysAppointments().subscribe(r => {
      this.pending = r.filter(a => a.status === 'BOOKED');
      const id = Number(this.route.snapshot.paramMap.get('appointmentId'));
      if (id) this.pick(id);
    });
  }

  pick(id: number | null) {
    this.apptId = id;
    this.selected = this.pending.find(a => a.id === id) ?? null;
    this.bp = ''; this.temp = null; this.notes = '';
  }

  complete() {
    this.api.completeConsultation({ appointmentId: this.apptId!, bloodPressure: this.bp, temperature: this.temp, notes: this.notes })
      .subscribe({
        next: c => {
          this.msg = `Consultation completed for ${c.appointment.patient.name}`; this.isErr = false;
          this.pending = this.pending.filter(a => a.id !== c.appointment.id);
          this.pick(null);
          if (this.patientId === c.appointment.patient.id) this.loadHistory(this.patientId);
        },
        error: e => { this.msg = errMsg(e); this.isErr = true; }
      });
  }

  loadHistory(pid: number | null) {
    this.patientId = pid;
    if (pid) this.api.patientConsultations(pid).subscribe(r => this.history = r);
  }
}
