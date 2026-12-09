# OPD Mini-Module

Patient Registration → Appointment Booking → Consultation Summary.
Stack: Spring Boot 3 + JPA + MySQL (backend), Angular 18 standalone components (frontend).

## About

A small, demo-ready Outpatient Department (OPD) module built as a Java Developer Intern assignment. It covers the core OPD flow end to end:

- **Patient registration** – add patients (name, gender, age, phone), list them, and search by name or phone.
- **Appointment booking** – book a patient with a doctor for a date/time and view today's appointments.
- **Doctor consultation** – record vitals (blood pressure, temperature) and notes, mark the consultation complete, and view a patient's completed consultations.
- **Basic login** (optional item) – username/password sign-in; all APIs except login need a token. No roles/RBAC.
- **Sample reports** (optional item) – totals, today's appointments, doctor workload and a 7-day appointment chart.

| Layer | Technology |
|---|---|
| Backend | Java 17+, Spring Boot 3.4, Spring Data JPA, Bean Validation |
| Database | MySQL |
| Frontend | Angular 18 (standalone components, routing, HttpClient) |

Out of scope: full role-based access control (RBAC).

## MySQL setup (one time)

Log in to MySQL as an admin and create a database user for the app (choose your own password, or leave it empty for a local demo):

```sql
CREATE DATABASE IF NOT EXISTS opd_db;
CREATE USER 'opd_user'@'localhost' IDENTIFIED BY 'your_password';
GRANT ALL PRIVILEGES ON opd_db.* TO 'opd_user'@'localhost';
```

Tables are created automatically on first start (`spring.jpa.hibernate.ddl-auto=update`). No credentials are stored in the repo; they are passed via `DB_USER` / `DB_PASSWORD`.

## Run

**Prerequisites:** JDK 17+, Maven, Node 18+, MySQL running locally.

```bash
# 1. Backend (creates database opd_db automatically)
cd backend
DB_USER=opd_user DB_PASSWORD=your_password mvn spring-boot:run   # http://localhost:8080

# 2. Frontend
cd frontend
npm install
npm start                                                     # http://localhost:4200
```

DB settings are in `backend/src/main/resources/application.properties` (env vars `DB_URL`, `DB_USER`, `DB_PASSWORD`).
Three doctors and a demo login are seeded on first start.

**Demo login:** username `admin`, password `admin123` (override with env vars `APP_USER` / `APP_PASSWORD` before the first start; the password is stored BCrypt-hashed).

## REST APIs

| Method | URL | Purpose |
|---|---|---|
| POST | `/api/auth/login` | Login → `{token, username}` (all other APIs need `Authorization: Bearer <token>`) |
| POST | `/api/auth/logout` | Invalidate the token |
| GET | `/api/reports/summary` | Totals, today's counts, doctor workload, last 7 days |
| POST | `/api/patients` | Register patient (name, gender, age, phone) |
| GET | `/api/patients?q=` | List patients; `q` searches name or phone |
| GET | `/api/doctors` | Doctors for the booking dropdown |
| POST | `/api/appointments` | Book (patientId, doctorId, appointmentTime) |
| GET | `/api/appointments/today` | Today's appointments |
| POST | `/api/consultations` | Save vitals + notes and mark complete |
| GET | `/api/consultations/patient/{id}` | Completed consultations for a patient |

## Functional flow (for review)

1. **Patients screen** – register a patient; the table below lists and live-searches by name/phone.
2. **Appointments screen** – pick patient + doctor + date/time → status `BOOKED`. Today's list shows a "Consult" link for booked ones.
3. **Consultation screen** – choose a pending appointment, enter vitals (blood pressure, temperature) and notes, then "Mark Complete". The appointment becomes `COMPLETED`; history per patient is shown at the bottom.

## Code flow

`Controller` (validates DTO with `@Valid`) → `Service` (business rules) → `Repository` (Spring Data JPA) → MySQL.

- Entities: `Patient`, `Doctor`, `Appointment` (ManyToOne to both, status enum), `Consultation` (OneToOne to Appointment).
- `ConsultationService.complete` is `@Transactional`: saves the consultation and flips the appointment to `COMPLETED` together; completing twice is rejected (400).
- `GlobalExceptionHandler` turns validation / not-found errors into `{ "message": ... }` JSON, which the UI shows in a banner.
- `CorsConfig` allows the Angular dev server (`localhost:4200`).
- Angular: one `ApiService` wraps all HTTP calls; three standalone page components under `src/app/pages`, routed in `app.routes.ts`.

## Login & reports (optional items)

- `AuthService` checks the BCrypt-hashed password and issues a random token kept in memory (cleared when the backend restarts).
- `AuthInterceptor` (Spring `HandlerInterceptor`) rejects `/api/**` calls without a valid token with 401. In Angular, `authInterceptor` attaches the token and redirects to `/login` on 401; `authGuard` protects the routes.
- `ReportService` builds the summary from simple count / group-by queries; the Reports screen renders it.

Kept deliberately simple: no roles, no token expiry, tokens are lost on restart.
