
import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

import { Movie } from '../../movie.model';
import { DiscountPipe } from '../../pipes/discount-pipe';
import { MovieDurationPipe } from '../../pipes/movie-duration-pipe';

import { MovieHighlightDirective } from '../../directives/movie-highlight';
import { TrendingMovieDirective } from '../../directives/trending-movie';

@Component({
  selector: 'app-movie-card',
  standalone: true,

  imports: [
    CommonModule,
    DiscountPipe,
    MovieDurationPipe,
    MovieHighlightDirective,
    TrendingMovieDirective
  ],

  templateUrl: './movie-card.html'
})
export class MovieCardComponent {

  @Input() movie!: Movie;

  @Output() book = new EventEmitter<number>();

}
