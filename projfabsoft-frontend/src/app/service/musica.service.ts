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

  saveMusica(musica: Musica) {
    if (musica.id) {
      return this.http.put<Musica>(this.apiURL + '/' + musica.id, musica);
    }
    return this.http.post<Musica>(this.apiURL, musica);
  }

  getMusicaById(id: number) {
    return this.http.get<Musica>(this.apiURL + '/' + id);
  }

  excluirMusica(id: number) {
    return this.http.delete<Musica>(this.apiURL + '/' + id);
  }
}
