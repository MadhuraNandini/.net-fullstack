import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormControl, ReactiveFormsModule } from '@angular/forms';

import { ApplicationService } from '../../services/application.service';
import { JobApplication } from '../../models/application.model';

@Component({
  selector: 'app-applications',
  standalone: true,
  imports: [CommonModule, RouterLink, ReactiveFormsModule],
  template: `
    <div class="container">

      <h2 class="text-center text-primary mb-4">
        Submitted Applications
      </h2>

      <div class="row mb-4">

        <div class="col-md-6 mb-2">
          <input type="text"
            class="form-control"
            placeholder="Search applicant name"
            [formControl]="searchControl">
        </div>

        <div class="col-md-6 mb-2">
          <select class="form-select"
            [formControl]="roleControl">

            <option value="">All Job Roles</option>
            <option>Frontend Developer</option>
            <option>Backend Developer</option>
            <option>Full Stack Developer</option>
            <option>Software Tester</option>
            <option>Data Analyst</option>
            <option>UI/UX Designer</option>

          </select>
        </div>

      </div>

      @if (filteredApplications.length === 0) {

        <div class="alert alert-warning text-center">
          No Applications Found
        </div>

      } @else {

        <div class="table-responsive">

          <table class="table table-bordered table-striped">

            <thead class="table-primary">
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Qualification</th>
                <th>Job Role</th>
                <th>Experience</th>
                <th>Technical Skills</th>
                <th>Expected Salary</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>

              @for (app of filteredApplications; track app.id) {

                <tr>

                  <td>{{app.personalInformation.fullName}}</td>

                  <td>{{app.personalInformation.email}}</td>

                  <td>{{app.educationalInformation.qualification}}</td>

                  <td>{{app.professionalInformation.jobRole}}</td>

                  <td>{{app.professionalInformation.experienceType}}</td>

                  <td>{{getSkillNames(app)}}</td>

                  <td>
                    {{app.professionalInformation.expectedSalary | currency:'INR':'symbol'}}
                  </td>

                  <td>
                    <a class="btn btn-info btn-sm me-1"
                      [routerLink]="['/applications', app.id]">
                      View
                    </a>

                    <button class="btn btn-danger btn-sm"
                      (click)="deleteApplication(app.id)">
                      Delete
                    </button>
                  </td>

                </tr>

              }

            </tbody>

          </table>

        </div>

      }

    </div>
  `
})
export class Applications implements OnInit {

  allApplications: JobApplication[] = [];

  searchControl = new FormControl('');
  roleControl = new FormControl('');

  constructor(
    private applicationService: ApplicationService
  ) {}

  ngOnInit(): void {

    this.loadApplications();

    this.searchControl.valueChanges.subscribe(() => {
      this.filterApplications();
    });

    this.roleControl.valueChanges.subscribe(() => {
      this.filterApplications();
    });
  }

  loadApplications(): void {
    this.allApplications =
      this.applicationService.getAllApplications();
  }

  get filteredApplications(): JobApplication[] {

    const search = (this.searchControl.value || '').toLowerCase();
    const role = this.roleControl.value || '';

    return this.allApplications.filter(app => {

      const name =
        app.personalInformation.fullName.toLowerCase();

      const matchesName = name.includes(search);

      const matchesRole =
        !role || app.professionalInformation.jobRole === role;

      return matchesName && matchesRole;
    });
  }

  getSkillNames(app: JobApplication): string {
    return app.skills
      .map(skill => skill.skillName)
      .join(', ');
  }

  deleteApplication(id: number): void {

    const confirmDelete = confirm(
      'Are you sure you want to delete this application?'
    );

    if (confirmDelete) {
      this.applicationService.deleteApplication(id);
      this.loadApplications();
    }
  }

  filterApplications(): void {
    // Filtered applications are calculated by the getter.
  }
}