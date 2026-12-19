
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-employee-dashboard',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="container">

      <div class="card shadow p-4">

        <h2 class="text-success">
          Welcome {{ authService.getUser()?.name }}!
        </h2>

        <h4 class="mt-3">Employee Profile</h4>

        <p><b>Name:</b> Ravi Kumar</p>
        <p><b>Email:</b> employee@gmail.com</p>
        <p><b>Department:</b> IT</p>
        <p><b>Designation:</b> Developer</p>

        <hr>

        <h4>Assigned Tasks</h4>

        <table class="table table-bordered">

          <thead class="table-success">
            <tr>
              <th>Task ID</th>
              <th>Task Name</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>

            <tr *ngFor="let task of tasks">

              <td>{{ task.id }}</td>
              <td>{{ task.name }}</td>

              <td [ngSwitch]="task.status">

                <span *ngSwitchCase="'Pending'"
                      class="badge bg-warning text-dark">
                  Pending
                </span>

                <span *ngSwitchCase="'In Progress'"
                      class="badge bg-primary">
                  In Progress
                </span>

                <span *ngSwitchCase="'Completed'"
                      class="badge bg-success">
                  Completed
                </span>

                <span *ngSwitchDefault
                      class="badge bg-secondary">
                  Unknown
                </span>

              </td>

            </tr>

          </tbody>

        </table>

      </div>

    </div>
  `
})
export class EmployeeDashboardComponent {

  constructor(public authService: AuthService) {}

  tasks = [
    { id: 1, name: 'Complete Angular Project', status: 'Pending' },
    { id: 2, name: 'Prepare Documentation', status: 'In Progress' },
    { id: 3, name: 'Submit Daily Report', status: 'Completed' },
    { id: 4, name: 'Testing Application', status: 'Pending' }
  ];

}
