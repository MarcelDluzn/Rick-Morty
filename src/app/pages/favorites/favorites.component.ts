import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FavoritesService } from '../../services/favorites.service';

@Component({
  selector: 'app-favorites',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './favorites.html',
  styleUrl: './favorites.component.css'
})
export class FavoritesComponent {
  favService = inject(FavoritesService);
  favorites: any[] = [];

  constructor() {
    this.loadFavs();
  }

  loadFavs() {
    this.favorites = this.favService.getFavorites();
  }

  remove(id: number, type: string) {
    this.favService.removeFavorite(id, type);
    this.loadFavs();
  }
}