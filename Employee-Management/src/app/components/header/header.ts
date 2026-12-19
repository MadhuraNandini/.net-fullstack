
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <nav class="navbar navbar-dark bg-primary px-4">

      <a class="navbar-brand" routerLink="/login">
        Employee Management
      </a>

      <div class="d-flex align-items-center gap-3">

        <ng-container *ngIf="authService.isLoggedIn()">

          <a *ngIf="authService.getRole() === 'ADMIN'"
             class="text-white"
             routerLink="/admin/dashboard">
            Admin Dashboard
          </a>

          <a *ngIf="authService.getRole() === 'ADMIN'"
             class="text-white"
             routerLink="/admin/employees">
            Employees
          </a>

          <a *ngIf="authService.getRole() === 'EMPLOYEE'"
             class="text-white"
             routerLink="/employee/dashboard">
            Employee Dashboard
          </a>

          <span class="text-white">
            {{ authService.getUser()?.name }}
          </span>

          <button class="btn btn-light btn-sm"
                  (click)="logout()">
            Logout
          </button>

        </ng-container>

        <a *ngIf="!authService.isLoggedIn()"
           class="text-white"
           routerLink="/login">
          Login
        </a>

      </div>

    </nav>
  `
})
export class HeaderComponent {

  constructor(
    public authService: AuthService,
    private router: Router
  ) {}

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
