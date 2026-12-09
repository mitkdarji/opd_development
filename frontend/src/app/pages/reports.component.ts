import { Component, OnInit } from '@angular/core';
import { ApiService } from '../services/api.service';
import { ReportSummary } from '../models/models';

@Component({
  selector: 'app-reports',
  standalone: true,
  template: `
    @if (r) {
      <div class="card">
        <h2>Summary</h2>
        <div class="stats">
          <div class="stat"><b>{{ r.totalPatients }}</b><span>Patients</span></div>
          <div class="stat"><b>{{ r.totalAppointments }}</b><span>Appointments (all)</span></div>
          <div class="stat"><b>{{ r.appointmentsToday }}</b><span>Appointments today</span></div>
          <div class="stat"><b>{{ r.completedToday }}</b><span>Completed today</span></div>
        </div>
      </div>

      <div class="card">
        <h2>Doctor Workload</h2>
        <table>
          <tr><th>Doctor</th><th>Appointments</th><th>Completed</th></tr>
          @for (d of r.doctorWorkload; track d.doctor) {
            <tr><td>{{ d.doctor }}</td><td>{{ d.total }}</td><td>{{ d.completed }}</td></tr>
          } @empty { <tr><td colspan="3" class="muted">No data yet</td></tr> }
        </table>
      </div>

      <div class="card">
        <h2>Appointments - Last 7 Days</h2>
        <table>
          <tr><th>Date</th><th>Appointments</th><th></th></tr>
          @for (d of r.last7Days; track d.date) {
            <tr>
              <td>{{ d.date }}</td><td>{{ d.appointments }}</td>
              <td>@if (d.appointments > 0) { <div class="bar" [style.width.px]="d.appointments * 24"></div> }</td>
            </tr>
          }
        </table>
      </div>
    } @else { <p class="muted">Loading report...</p> }
  `
})
export class ReportsComponent implements OnInit {
  r: ReportSummary | null = null;
  constructor(private api: ApiService) {}
  ngOnInit() { this.api.reportSummary().subscribe(r => this.r = r); }
}
