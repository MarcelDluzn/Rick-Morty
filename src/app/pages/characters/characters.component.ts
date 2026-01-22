import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api.service';
import { FavoritesService } from '../../services/favorites.service';
import { Character } from '../../models/api-types';

@Component({
  selector: 'app-characters',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './characters.html',
  styleUrl: './characters.css'
})
export class CharactersComponent {
  private apiService = inject(ApiService);
  private favService = inject(FavoritesService);
  
  characters: Character[] = [];
  currentPage: number = 1;
  
  filterName: string = '';
  filterStatus: string = '';
  filterSpecies: string = '';

  constructor() {
    this.loadData();
  }

  loadData() {
    this.apiService.getCharacters(this.currentPage, this.filterName, this.filterStatus, this.filterSpecies).subscribe({
      next: (response) => {
        this.characters = response.results;
      },
      error: (err) => {
        console.error(err);
        this.characters = [];
      }
    });
  }

  onFilterChange() {
    this.currentPage = 1;
    this.loadData();
  }

  addToFav(character: Character) {
    this.favService.addFavorite(character, 'character');
  }

  nextPage() {
    this.currentPage++;
    this.loadData();
  }

  prevPage() {
    if (this.currentPage > 1) {
      this.currentPage--;
      this.loadData();
    }
  }
}