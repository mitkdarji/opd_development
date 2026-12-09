import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { errMsg } from '../services/api.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  template: `
    <div class="card" style="max-width:380px;margin:60px auto">
      <h2>Login</h2>
      @if (err) { <div class="msg err">{{ err }}</div> }
      <form #f="ngForm" (ngSubmit)="submit()" style="flex-direction:column;align-items:stretch">
        <label>Username <input name="u" [(ngModel)]="username" required autocomplete="username"></label>
        <label>Password <input name="p" type="password" [(ngModel)]="password" required autocomplete="current-password"></label>
        <button [disabled]="f.invalid" style="margin-top:4px">Sign in</button>
      </form>
      <div class="msg demo">
        <b>Demo login (for testing)</b><br>
        Username: <code>admin</code><br>
        Password: <code>admin123</code>
      </div>
    </div>
  `
})
export class LoginComponent {
  username = '';
  password = '';
  err = '';

  constructor(private auth: AuthService, private router: Router) {}

  submit() {
    this.auth.login(this.username, this.password).subscribe({
      next: () => this.router.navigate(['/patients']),
      error: e => this.err = e?.status === 401 ? 'Invalid username or password' : errMsg(e)
    });
  }
}
