
import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  template: `
    <footer>
      <p>
        © 2026 Student Management System.
        All Rights Reserved.
      </p>
    </footer>
  `,
  styles: [`
    footer {
      background: #263b80;
      color: white;
      padding: 15px;
      text-align: center;
    }
  `]
})
export class FooterComponent {}
