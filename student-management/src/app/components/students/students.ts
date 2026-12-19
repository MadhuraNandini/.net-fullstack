
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { StudentCardComponent } from '../student-card/student-card';
import { STUDENTS, Student } from '../../student-data';

@Component({
  selector: 'app-students',
  standalone: true,
  imports: [StudentCardComponent, RouterLink],
  template: `
    <div class="container">

      <h1>Our Students</h1>

      <div class="filters">
        <a routerLink="/students">All</a>
        <a [routerLink]="['/students']"
           [queryParams]="{department: 'CSE'}">CSE</a>
        <a [routerLink]="['/students']"
           [queryParams]="{department: 'ECE'}">ECE</a>
        <a [routerLink]="['/students']"
           [queryParams]="{department: 'IT'}">IT</a>
      </div>

      <h3>{{ selectedDepartment || 'All Departments' }}</h3>

      <div class="student-list">

        @for (student of filteredStudents; track student.id) {
          <app-student-card [student]="student">
          </app-student-card>
        } @empty {
          <p>No students found.</p>
        }

      </div>

    </div>
  `,
  styles: [`
    .container {
      padding: 35px;
      text-align: center;
      min-height: 400px;
    }

    .filters {
      margin: 20px;
    }

    .filters a {
      margin: 8px;
      padding: 10px 18px;
      background: #263b80;
      color: white;
      text-decoration: none;
      border-radius: 5px;
    }

    .student-list {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: 25px;
      margin-top: 30px;
    }
  `]
})
export class StudentsComponent implements OnInit {

  students: Student[] = STUDENTS;

  filteredStudents: Student[] = STUDENTS;

  selectedDepartment = '';

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {

    this.route.queryParamMap.subscribe(params => {

      this.selectedDepartment =
        params.get('department') || '';

      if (this.selectedDepartment) {

        this.filteredStudents = this.students.filter(
          student =>
            student.department === this.selectedDepartment
        );

      } else {

        this.filteredStudents = this.students;

      }

    });

  }
}
