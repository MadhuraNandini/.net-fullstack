
import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Student } from '../../student-data';

@Component({
  selector: 'app-student-card',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="card">

      <img [src]="student.image" [alt]="student.name">

      <h3>{{ student.name }}</h3>

      <p><b>Roll No:</b> {{ student.rollNo }}</p>

      <p><b>Department:</b> {{ student.department }}</p>

      <a [routerLink]="['/students', student.id]">
        View Details
      </a>

    </div>
  `,
  styles: [`
    .card {
      width: 230px;
      padding: 20px;
      text-align: center;
      background: white;
      border-radius: 10px;
      box-shadow: 0 2px 10px #ccc;
    }

    img {
      width: 100px;
      height: 100px;
      border-radius: 50%;
      object-fit: cover;
    }

    a {
      display: inline-block;
      background: #263b80;
      color: white;
      padding: 9px 15px;
      border-radius: 5px;
      text-decoration: none;
    }
  `]
})
export class StudentCardComponent {
  @Input({ required: true }) student!: Student;
}
