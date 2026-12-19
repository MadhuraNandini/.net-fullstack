
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EMPLOYEES } from '../../employee-data';

@Component({
  selector: 'app-employee-list',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="container">

      <h2 class="text-primary mb-4">Employee List</h2>

      <div class="table-responsive">

        <table class="table table-bordered table-striped">

          <thead class="table-primary">
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Department</th>
              <th>Designation</th>
              <th>Salary</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>

            <tr *ngFor="let emp of employees">
              <td>{{ emp.id }}</td>
              <td>{{ emp.name }}</td>
              <td>{{ emp.email }}</td>
              <td>{{ emp.department }}</td>
              <td>{{ emp.designation }}</td>
              <td>{{ emp.salary }}</td>

              <td>
                <button class="btn btn-warning btn-sm me-2">
                  Edit
                </button>

                <button class="btn btn-danger btn-sm">
                  Delete
                </button>
              </td>
            </tr>

          </tbody>

        </table>

      </div>

      <button class="btn btn-success">
        Add Employee
      </button>

    </div>
  `
})
export class EmployeeListComponent {

  employees = EMPLOYEES;

}
