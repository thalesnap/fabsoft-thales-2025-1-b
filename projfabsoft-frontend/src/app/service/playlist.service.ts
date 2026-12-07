import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Playlist } from '../model/playlist';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class PlaylistService {
  apiURL = environment.apiUrl + '/api/v1/playlists';

  constructor(private http: HttpClient) {}

  getPlaylists() {
    return this.http.get<Playlist[]>(this.apiURL);
  }
}
