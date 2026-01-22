import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class FavoritesService {
  private storageKey = 'rick_morty_favs';

  getFavorites(): any[] {
    const data = localStorage.getItem(this.storageKey);
    return data ? JSON.parse(data) : [];
  }

  addFavorite(item: any, type: 'character' | 'episode' | 'location') {
    const current = this.getFavorites();
    if (!current.find((f: any) => f.id === item.id && f.type === type)) {
      const itemToSave = { ...item, type };
      current.push(itemToSave);
      localStorage.setItem(this.storageKey, JSON.stringify(current));
      alert('Dodano do ulubionych!');
    } else {
      alert('To już jest w ulubionych!');
    }
  }

  removeFavorite(id: number, type: string) {
    let current = this.getFavorites();
    current = current.filter((item: any) => !(item.id === id && item.type === type));
    localStorage.setItem(this.storageKey, JSON.stringify(current));
  }
}