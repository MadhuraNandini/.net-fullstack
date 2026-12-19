
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { STUDENTS, Student } from '../../student-data';

@Component({
  selector: 'app-student-details',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="details">

      @if (student) {

        <h1>Student Details</h1>

        <img [src]="student.image" [alt]="student.name">

        <h2>{{ student.name }}</h2>

        <p><b>Student ID:</b> {{ student.id }}</p>

        <p><b>Roll Number:</b> {{ student.rollNo }}</p>

        <p><b>Department:</b> {{ student.department }}</p>

        <p><b>Email:</b> {{ student.email }}</p>

        <p><b>Year:</b> {{ student.year }}</p>

        <a routerLink="/students">Back to Students</a>

      } @else {

        <h2>Student Not Found</h2>

        <a routerLink="/students">Back to Students</a>

      }

    </div>
  `,
  styles: [`
    .details {
      text-align: center;
      padding: 40px;
      min-height: 400px;
    }

    img {
      width: 130px;
      height: 130px;
      border-radius: 50%;
      object-fit: cover;
    }

    a {
      display: inline-block;
      padding: 10px 20px;
      background: #263b80;
      color: white;
      text-decoration: none;
      border-radius: 5px;
      margin-top: 15px;
    }
  `]
})
export class StudentDetailsComponent implements OnInit {

  student: Student | undefined;

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {

    this.route.paramMap.subscribe(params => {

      const id = Number(params.get('id'));

      this.student = STUDENTS.find(
        student => student.id === id
      );

    });

  }
}
