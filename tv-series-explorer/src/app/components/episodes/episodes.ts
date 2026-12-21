import { ShortDescriptionPipe } from './../../pipes/short-description-pipe';
import { RuntimeFormatPipe } from './../../pipes/runtime-format-pipe';
import { Episode } from './../../models/show.models';

import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';

import { ShowService } from '../../services/show.service';




@Component({
  selector: 'app-episodes',
  standalone: true,

  imports: [
    CommonModule,
    FormsModule,
    RouterLink,
    RuntimeFormatPipe,
    ShortDescriptionPipe
  ],

  templateUrl: './episodes.html'
})
export class Episodes implements OnInit {

  private route = inject(ActivatedRoute);
  private showService = inject(ShowService);

  episodes: Episode[] = [];

  loading = false;
  errorMessage = '';

  selectedSeason = '';

  seasons: number[] = [];
  showId = 0;

  ngOnInit(): void {

    this.showId = Number(
      this.route.snapshot.paramMap.get('id')
    );

    if (!Number.isInteger(this.showId) || this.showId <= 0) {
      this.errorMessage = 'Invalid show ID.';
      return;
    }

    this.loadEpisodes();

  }

  loadEpisodes(): void {

    this.loading = true;

    this.showService.getEpisodesByShowId(this.showId)
      .subscribe({

        next: (data) => {

          this.episodes = data;

          this.seasons = [
            ...new Set(data.map(episode => episode.season))
          ].sort((a, b) => a - b);

          this.loading = false;

        },

        error: () => {

          this.errorMessage = 'Unable to load episodes.';
          this.loading = false;

        }

      });

  }

  get filteredEpisodes(): Episode[] {

    if (!this.selectedSeason) {
      return this.episodes;
    }

    return this.episodes.filter(
      episode => episode.season === Number(this.selectedSeason)
    );

  }

}
