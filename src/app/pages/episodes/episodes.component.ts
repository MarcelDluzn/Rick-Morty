import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api.service';
import { FavoritesService } from '../../services/favorites.service';
import { Episode } from '../../models/api-types';

@Component({
  selector: 'app-episodes',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './episodes.html',
  styleUrl: './episodes.css'
})
export class EpisodesComponent {
  api = inject(ApiService);
  favService = inject(FavoritesService);
  
  episodes: Episode[] = [];
  page = 1;
  
  filterName = '';
  filterCode = '';

  constructor() { this.load(); }

  load() {
    this.api.getEpisodes(this.page, this.filterName, this.filterCode).subscribe({
      next: (res) => this.episodes = res.results,
      error: (err: any) => { console.error(err); this.episodes = []; }
    });
  }

  addToFav(ep: Episode) {
    this.favService.addFavorite(ep, 'episode');
  }

  onFilterChange() { this.page = 1; this.load(); }
  
  changePage(delta: number) {
    this.page += delta;
    this.load();
  }
}