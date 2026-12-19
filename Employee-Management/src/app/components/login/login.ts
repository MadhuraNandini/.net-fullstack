
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="container">
      <div class="card shadow p-4 mx-auto login-card">

        <h2 class="text-center text-primary">
          Employee Management Login
        </h2>

        <form (ngSubmit)="login()">

          <div class="mb-3">
            <label class="form-label">Email</label>

            <input
              type="email"
              class="form-control"
              name="email"
              [(ngModel)]="email"
              placeholder="Enter email"
              required>
          </div>

          <div class="mb-3">
            <label class="form-label">Password</label>

            <input
              type="password"
              class="form-control"
              name="password"
              [(ngModel)]="password"
              placeholder="Enter password"
              required>
          </div>

          <p *ngIf="errorMessage" class="text-danger">
            {{ errorMessage }}
          </p>

          <button type="submit" class="btn btn-primary w-100">
            Login
          </button>

        </form>

        <hr>

        <small>Admin: admin@gmail.com / Admin@123</small>
        <small>Employee: employee@gmail.com / Employee@123</small>

      </div>
    </div>
  `,
  styles: [`
    .login-card {
      max-width: 430px;
      margin-top: 70px;
    }
  `]
})
export class LoginComponent {

  email = '';
  password = '';
  errorMessage = '';

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  login(): void {

    const success = this.authService.login(
      this.email,
      this.password
    );

    if (success) {

      const role = this.authService.getRole();

      if (role === 'ADMIN') {
        this.router.navigate(['/admin/dashboard']);
      }
      else if (role === 'EMPLOYEE') {
        this.router.navigate(['/employee/dashboard']);
      }

    } else {

      this.errorMessage = 'Invalid email or password!';

    }
  }
}
