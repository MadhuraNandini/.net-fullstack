
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink],
  template: `
    <header>
      <h2>Student Management</h2>

      <nav>
        <a routerLink="/home">Home</a>
        <a routerLink="/about">About</a>
        <a routerLink="/students">Students</a>
      </nav>
    </header>
  `,
  styles: [`
    header {
      background: #263b80;
      color: white;
      padding: 18px 35px;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    a {
      color: white;
      text-decoration: none;
      margin-left: 25px;
      font-weight: bold;
    }
  `]
})
export class HeaderComponent {}
