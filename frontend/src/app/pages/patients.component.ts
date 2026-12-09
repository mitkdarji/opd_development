import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ApiService, errMsg } from '../services/api.service';
import { Patient } from '../models/models';

@Component({
  selector: 'app-patients',
  standalone: true,
  imports: [FormsModule],
  template: `
    <div class="card">
      <h2>Register Patient</h2>
      @if (msg) { <div class="msg" [class.ok]="!isErr" [class.err]="isErr">{{ msg }}</div> }
      <form #f="ngForm" (ngSubmit)="save(f)">
        <label>Name <input name="name" [(ngModel)]="p.name" required></label>
        <label>Gender
          <select name="gender" [(ngModel)]="p.gender" required>
            <option value="" disabled>Select</option>
            <option>Male</option><option>Female</option><option>Other</option>
          </select>
        </label>
        <label>Age <input name="age" type="number" min="0" max="150" [(ngModel)]="p.age" required></label>
        <label>Phone <input name="phone" [(ngModel)]="p.phone" required pattern="\\d{10,15}" placeholder="10-15 digits"></label>
        <button [disabled]="f.invalid">Add Patient</button>
      </form>
    </div>

    <div class="card">
      <h2>Patients</h2>
      <form (ngSubmit)="load()">
        <label>Search by name or phone <input name="q" [(ngModel)]="q" (input)="load()"></label>
      </form>
      <table>
        <tr><th>ID</th><th>Name</th><th>Gender</th><th>Age</th><th>Phone</th></tr>
        @for (x of patients; track x.id) {
          <tr><td>{{ x.id }}</td><td>{{ x.name }}</td><td>{{ x.gender }}</td><td>{{ x.age }}</td><td>{{ x.phone }}</td></tr>
        } @empty { <tr><td colspan="5" class="muted">No patients found</td></tr> }
      </table>
    </div>
  `
})
export class PatientsComponent implements OnInit {
  p: Patient = { name: '', gender: '', age: null as any, phone: '' };
  patients: Patient[] = [];
  q = '';
  msg = '';
  isErr = false;

  constructor(private api: ApiService) {}
  ngOnInit() { this.load(); }

  load() { this.api.listPatients(this.q.trim()).subscribe(r => this.patients = r); }

  save(f: any) {
    this.api.addPatient(this.p).subscribe({
      next: r => {
        this.msg = `Patient "${r.name}" registered (ID ${r.id})`; this.isErr = false;
        f.resetForm({ gender: '' }); this.load();
      },
      error: e => { this.msg = errMsg(e); this.isErr = true; }
    });
  }
}
