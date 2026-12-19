
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="home">
      <h1>Welcome to Student Management System</h1>

      <p>
        Manage student information easily.
        View student profiles and department details.
      </p>

      <a routerLink="/students">View Students</a>
    </section>
  `,
  styles: [`
    .home {
      text-align: center;
      padding: 100px 20px;
      background: #eef3ff;
      min-height: 300px;
    }

    h1 {
      color: #263b80;
    }

    a {
      display: inline-block;
      background: #263b80;
      color: white;
      padding: 12px 25px;
      text-decoration: none;
      border-radius: 5px;
      margin-top: 20px;
    }
  `]
})
export class HomeComponent {}
