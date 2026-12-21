import { ShowStatusPipe } from './../../pipes/show-status-pipe';
import { GenreFormatPipe } from './../../pipes/genre-format-pipe';
import { RuntimeFormatPipe } from './../../pipes/runtime-format-pipe';
import { RatingStatusPipe } from './../../pipes/rating-status-pipe';
import { Show } from './../../models/show.models';

import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';


@Component({
  selector: 'app-show-card',
  standalone: true,

  imports: [
    RouterLink,
    RatingStatusPipe,
    RuntimeFormatPipe,
    GenreFormatPipe,
    ShowStatusPipe
  ],

  templateUrl: './show-card.html'
})
export class ShowCard {

  @Input() show!: Show;

}
