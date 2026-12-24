import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink],
  template: `
    <nav class="navbar navbar-expand-lg navbar-dark bg-primary">
      <div class="container">
        <a class="navbar-brand fw-bold" routerLink="/home">
          Job Application Portal
        </a>

        <div class="navbar-nav ms-auto">
          <a class="nav-link" routerLink="/home">Home</a>
          <a class="nav-link" routerLink="/apply">Apply Now</a>
          <a class="nav-link" routerLink="/applications">
            Applications
          </a>
        </div>
      </div>
    </nav>
  `
})
export class Header {}