import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Musica } from '../model/musica';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class MusicaService {
  apiURL = environment.apiUrl + '/api/v1/musicas';

  constructor(private http: HttpClient) {}

  getMusicas() {
    return this.http.get<Musica[]>(this.apiURL);
  }
}
