
import { Component } from '@angular/core';

import { Header } from './components/header/header';
import { MoviesComponent } from './components/movies/movies';
import { Footer } from './components/footer/footer';

@Component({
  selector: 'app-root',
  standalone: true,

  imports: [
    Header,
    MoviesComponent,
    Footer
  ],

  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  title = 'movie-booking-app';
}
