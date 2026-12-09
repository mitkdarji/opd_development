import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Appointment, Consultation, Doctor, Patient, ReportSummary } from '../models/models';

@Injectable({ providedIn: 'root' })
export class ApiService {
  private base = environment.apiUrl;
  constructor(private http: HttpClient) {}

  addPatient(p: Patient): Observable<Patient> { return this.http.post<Patient>(`${this.base}/patients`, p); }
  listPatients(q?: string): Observable<Patient[]> {
    let params = new HttpParams();
    if (q) params = params.set('q', q);
    return this.http.get<Patient[]>(`${this.base}/patients`, { params });
  }
  listDoctors(): Observable<Doctor[]> { return this.http.get<Doctor[]>(`${this.base}/doctors`); }
  bookAppointment(body: { patientId: number; doctorId: number; appointmentTime: string }): Observable<Appointment> {
    return this.http.post<Appointment>(`${this.base}/appointments`, body);
  }
  todaysAppointments(): Observable<Appointment[]> { return this.http.get<Appointment[]>(`${this.base}/appointments/today`); }
  getAppointment(id: number): Observable<Appointment> { return this.http.get<Appointment>(`${this.base}/appointments/${id}`); }
  completeConsultation(body: { appointmentId: number; bloodPressure: string; temperature: number | null; notes: string }): Observable<Consultation> {
    return this.http.post<Consultation>(`${this.base}/consultations`, body);
  }
  reportSummary(): Observable<ReportSummary> { return this.http.get<ReportSummary>(`${this.base}/reports/summary`); }
  patientConsultations(patientId: number): Observable<Consultation[]> {
    return this.http.get<Consultation[]>(`${this.base}/consultations/patient/${patientId}`);
  }
}

export function errMsg(e: any): string {
  return e?.error?.message ?? 'Something went wrong. Is the backend running?';
}
