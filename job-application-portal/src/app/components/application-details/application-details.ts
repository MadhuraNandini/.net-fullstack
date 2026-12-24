import { Component, OnInit } from '@angular/core';
import { CommonModule, TitleCasePipe, CurrencyPipe, DatePipe } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';

import { ApplicationService } from '../../services/application.service';
import { JobApplication } from '../../models/application.model';

@Component({
  selector: 'app-application-details',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    TitleCasePipe,
    CurrencyPipe,
    DatePipe
  ],
  template: `
    <div class="container">

      @if (application) {

        <h2 class="text-center text-primary mb-4">
          Application Details
        </h2>

        <div class="card mb-4">

          <div class="card-header bg-primary text-white">
            Personal Information
          </div>

          <div class="card-body">

            <p><b>Name:</b>
              {{application.personalInformation.fullName | titlecase}}
            </p>

            <p><b>Email:</b>
              {{application.personalInformation.email}}
            </p>

            <p><b>Phone:</b>
              {{application.personalInformation.phone}}
            </p>

            <p><b>Date of Birth:</b>
              {{application.personalInformation.dob | date}}
            </p>

            <p><b>Gender:</b>
              {{application.personalInformation.gender}}
            </p>

            <p><b>Address:</b>
              {{application.personalInformation.address}}
            </p>

            <p><b>City:</b>
              {{application.personalInformation.city}}
            </p>

            <p><b>PIN Code:</b>
              {{application.personalInformation.pinCode}}
            </p>

          </div>
        </div>

        <div class="card mb-4">

          <div class="card-header bg-primary text-white">
            Educational Information
          </div>

          <div class="card-body">

            <p><b>Qualification:</b>
              {{application.educationalInformation.qualification}}
            </p>

            <p><b>Specialization:</b>
              {{application.educationalInformation.specialization}}
            </p>

            <p><b>College:</b>
              {{application.educationalInformation.college}}
            </p>

            <p><b>Graduation Year:</b>
              {{application.educationalInformation.graduationYear}}
            </p>

            <p><b>Percentage:</b>
              {{application.educationalInformation.percentage}}%
            </p>

          </div>
        </div>

        <div class="card mb-4">

          <div class="card-header bg-primary text-white">
            Professional Information
          </div>

          <div class="card-body">

            <p><b>Job Role:</b>
              {{application.professionalInformation.jobRole}}
            </p>

            <p><b>Experience:</b>
              {{application.professionalInformation.experienceType}}
            </p>

            @if (application.professionalInformation.experienceType === 'Experienced') {
              <p><b>Years:</b>
                {{application.professionalInformation.yearsOfExperience}}
              </p>

              <p><b>Previous Company:</b>
                {{application.professionalInformation.previousCompany}}
              </p>

              <p><b>Notice Period:</b>
                {{application.professionalInformation.noticePeriod}}
              </p>
            }

            <p><b>Expected Salary:</b>
              {{application.professionalInformation.expectedSalary | currency:'INR'}}
            </p>

            <p><b>Preferred Location:</b>
              {{application.professionalInformation.preferredLocation}}
            </p>

          </div>
        </div>

        <div class="card mb-4">

          <div class="card-header bg-primary text-white">
            Technical Skills
          </div>

          <div class="card-body">

            @for (skill of application.skills; track $index) {

              <span class="badge bg-success me-2 mb-2">
                {{skill.skillName}} - {{skill.proficiency}}
              </span>

            }

          </div>
        </div>

        <div class="card mb-4">

          <div class="card-header bg-primary text-white">
            Project Details
          </div>

          <div class="card-body">

            @if (application.projects.length === 0) {
              <p>No projects added.</p>
            }

            @for (project of application.projects; track $index) {

              <div class="border rounded p-3 mb-3">

                <h5>{{project.title}}</h5>

                <p><b>Technologies:</b>
                  {{project.technologies}}
                </p>

                <p><b>Description:</b>
                  {{project.description}}
                </p>

                @if (project.githubUrl) {
                  <p>
                    <b>GitHub:</b>
                    <a [href]="project.githubUrl"
                       target="_blank"
                       rel="noopener">
                      {{project.githubUrl}}
                    </a>
                  </p>
                }

              </div>

            }

          </div>
        </div>

        <div class="text-center mb-4">

          <a routerLink="/applications"
             class="btn btn-primary">
            Back to Applications
          </a>

        </div>

      } @else {

        <div class="alert alert-danger">
          Application not found.
        </div>

        <a routerLink="/applications" class="btn btn-primary">
          Back to Applications
        </a>

      }

    </div>
  `
})
export class ApplicationDetails implements OnInit {

  application?: JobApplication;

  constructor(
    private route: ActivatedRoute,
    private applicationService: ApplicationService
  ) {}

  ngOnInit(): void {

    const id = Number(
      this.route.snapshot.paramMap.get('id')
    );

    this.application =
      this.applicationService.getApplicationById(id);
  }
}