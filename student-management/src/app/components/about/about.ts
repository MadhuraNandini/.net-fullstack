
import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  standalone: true,
  template: `
    <div class="about">
      <h1>About Our Institution</h1>

      <p>
        Our institution provides quality education
        and encourages students to develop technical,
        communication and professional skills.
      </p>

      <h3>Our Mission</h3>
      <p>To provide excellent education and career opportunities.</p>
    </div>
  `,
  styles: [`
    .about {
      padding: 60px;
      text-align: center;
      min-height: 350px;
    }

    h1 {
      color: #263b80;
    }
  `]
})
export class AboutComponent {}
