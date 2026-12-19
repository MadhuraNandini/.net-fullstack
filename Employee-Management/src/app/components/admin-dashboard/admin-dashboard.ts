
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { EMPLOYEES } from '../../employee-data';
import { EmployeeListComponent } from '../employee-list/employee-list';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink, EmployeeListComponent],
  template: `
    <div class="container">

      <div class="card shadow p-4">

        <h2 class="text-primary">
          Welcome Admin!
        </h2>

        <p>
          Manage all employee information from this dashboard.
        </p>

        <div class="alert alert-success">
          Total Employees:
          <strong>{{ employees.length }}</strong>
        </div>

        <a routerLink="/admin/employees"
           class="btn btn-primary mb-3">
          View All Employees
        </a>

        <app-employee-list></app-employee-list>

      </div>

    </div>
  `
})
export class AdminDashboardComponent {

  employees = EMPLOYEES;

}
