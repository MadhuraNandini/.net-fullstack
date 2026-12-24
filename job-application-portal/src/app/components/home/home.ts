import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="text-center bg-light p-5 rounded shadow-sm">
      <h1 class="text-primary">
        Welcome to Online Job Application Portal
      </h1>

      <p class="lead mt-3">
        Apply for your dream job through our online application portal.
      </p>

      <p>
        Submit your personal, educational and professional information.
      </p>

      <a routerLink="/apply" class="btn btn-primary btn-lg mt-3">
        Apply Now
      </a>
    </div>

    <div class="row mt-4">
      <div class="col-md-4 mb-3">
        <div class="card p-3 text-center h-100">
          <h5>Easy Application</h5>
          <p>Fill your application through a simple online form.</p>
        </div>
      </div>

      <div class="col-md-4 mb-3">
        <div class="card p-3 text-center h-100">
          <h5>Form Validation</h5>
          <p>All required details are validated before submission.</p>
        </div>
      </div>

      <div class="col-md-4 mb-3">
        <div class="card p-3 text-center h-100">
          <h5>Track Application</h5>
          <p>View and manage your submitted applications.</p>
        </div>
      </div>
    </div>
  `
})
export class Home {}