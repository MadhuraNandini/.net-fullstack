
import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { ShowService } from '../../services/show.service';
import { Show } from '../../models/show.models';
import { ShowCard } from '../show-card/show-card';

@Component({
  selector: 'app-shows',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ShowCard
  ],
  templateUrl: './shows.html'
})
export class Shows implements OnInit {

  private showService = inject(ShowService);

  shows: Show[] = [];
  loading = false;
  errorMessage = '';

  searchText = '';
  selectedLanguage = '';
  selectedGenre = '';
  selectedRating = '';
  selectedStatus = '';

  languages: string[] = ['English', 'Telugu'];
  genres: string[] = [];

  ngOnInit(): void {
    this.loadShows();
  }

  // Load English and Telugu shows
  loadShows(): void {

    this.loading = true;
    this.errorMessage = '';

    this.showService.getAllShows().subscribe({

      next: (data) => {

        this.shows = data.filter(show =>
          show.language === 'English' ||
          show.language === 'Telugu'
        );

        this.genres = [
          ...new Set(
            this.shows.flatMap(show => show.genres || [])
          )
        ].sort();

        this.loading = false;
      },

      error: (error) => {

  console.error('API Error:', error);

  this.errorMessage =
    'Unable to load TV shows. Please try again.';

  this.loading = false;
}

    });
  }

  // Search English and Telugu shows
  searchShows(): void {

    const query = this.searchText.trim();

    if (!query) {
      this.loadShows();
      return;
    }

    this.loading = true;
    this.errorMessage = '';

    this.showService.searchShows(query).subscribe({

      next: (data) => {

        this.shows = data.filter(show =>
          show.language === 'English' ||
          show.language === 'Telugu'
        );

        this.loading = false;
      },

      error: () => {
        this.errorMessage = 'Search failed. Please try again.';
        this.loading = false;
      }

    });

  }

  // Apply filters
  get filteredShows(): Show[] {

    return this.shows.filter(show => {

      const languageMatch =
        !this.selectedLanguage ||
        show.language === this.selectedLanguage;

      const genreMatch =
        !this.selectedGenre ||
        show.genres?.includes(this.selectedGenre);

      const rating = show.rating?.average;

      const ratingMatch =
        !this.selectedRating ||
        (
          this.selectedRating === 'high' &&
          rating !== null &&
          rating !== undefined &&
          rating >= 8
        ) ||
        (
          this.selectedRating === 'medium' &&
          rating !== null &&
          rating !== undefined &&
          rating >= 6 &&
          rating < 8
        ) ||
        (
          this.selectedRating === 'low' &&
          rating !== null &&
          rating !== undefined &&
          rating < 6
        ) ||
        (
          this.selectedRating === 'unrated' &&
          (rating === null || rating === undefined)
        );

      const statusMatch =
        !this.selectedStatus ||
        show.status === this.selectedStatus;

      return languageMatch &&
        genreMatch &&
        ratingMatch &&
        statusMatch;

    });

  }

  // Clear all filters
  clearFilters(): void {

    this.searchText = '';
    this.selectedLanguage = '';
    this.selectedGenre = '';
    this.selectedRating = '';
    this.selectedStatus = '';

    this.loadShows();

  }

}
