import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api.service';
import { FavoritesService } from '../../services/favorites.service';
import { Location } from '../../models/api-types';

@Component({
  selector: 'app-locations',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './locations.html',
  styleUrl: './locations.css'
})
export class LocationsComponent {
  api = inject(ApiService);
  favService = inject(FavoritesService);
  
  locations: Location[] = [];
  page = 1;
  
  filterName = '';
  filterType = '';
  filterDimension = '';

  constructor() { this.load(); }

  load() {
    this.api.getLocations(this.page, this.filterName, this.filterType, this.filterDimension).subscribe({
      next: (res) => this.locations = res.results,
      error: (err: any) => { console.error(err); this.locations = []; }
    });
  }

  addToFav(loc: Location) {
    this.favService.addFavorite(loc, 'location');
  }

  onFilterChange() { this.page = 1; this.load(); }

  changePage(delta: number) {
    this.page += delta;
    this.load();
  }
}