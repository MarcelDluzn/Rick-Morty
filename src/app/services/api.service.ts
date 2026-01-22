import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ApiResponse, Character, Episode, Location } from '../models/api-types';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private http = inject(HttpClient);
  private apiUrl = 'https://rickandmortyapi.com/api';

  getCharacters(page: number = 1, name: string = '', status: string = '', species: string = ''): Observable<ApiResponse<Character>> {
    return this.http.get<ApiResponse<Character>>(
      `${this.apiUrl}/character/?page=${page}&name=${name}&status=${status}&species=${species}`
    );
  }

  getEpisodes(page: number = 1, name: string = '', episode: string = ''): Observable<ApiResponse<Episode>> {
    return this.http.get<ApiResponse<Episode>>(
      `${this.apiUrl}/episode/?page=${page}&name=${name}&episode=${episode}`
    );
  }

  getLocations(page: number = 1, name: string = '', type: string = '', dimension: string = ''): Observable<ApiResponse<Location>> {
    return this.http.get<ApiResponse<Location>>(
      `${this.apiUrl}/location/?page=${page}&name=${name}&type=${type}&dimension=${dimension}`
    );
  }
}