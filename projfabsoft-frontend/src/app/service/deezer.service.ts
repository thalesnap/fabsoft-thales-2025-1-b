import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map } from 'rxjs';
import { Musica } from '../model/musica';
import { Genero } from '../model/genero';
import { Playlist } from '../model/playlist';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class DeezerService {
  apiURL = environment.apiUrl + '/api/v1/deezer';

  constructor(private http: HttpClient) {}

  // generoId 0 traz as mais tocadas em geral
  getMusicas(generoId: number = 0) {
    return this.http.get<{ data: any[] }>(this.apiURL + '/top', { params: { genero: generoId } })
      .pipe(map(resposta => (resposta.data ?? []).map(t => this.paraMusica(t))));
  }

  buscarMusicas(termo: string) {
    return this.http.get<{ data: any[] }>(this.apiURL + '/busca', { params: { q: termo } })
      .pipe(map(resposta => (resposta.data ?? []).map(t => this.paraMusica(t))));
  }

  getGeneros() {
    return this.http.get<{ data: any[] }>(this.apiURL + '/generos')
      .pipe(map(resposta => (resposta.data ?? [])
        .filter(g => g.id !== 0)
        .map(g => this.paraGenero(g))));
  }

  // sem termo traz as playlists mais ouvidas
  getPlaylists(termo: string = '') {
    return this.http.get<{ data: any[] }>(this.apiURL + '/playlists', { params: { q: termo } })
      .pipe(map(resposta => (resposta.data ?? []).map(p => this.paraPlaylist(p))));
  }

  getMusicasDaPlaylist(id: number) {
    return this.http.get<{ data: any[] }>(this.apiURL + '/playlists/' + id)
      .pipe(map(resposta => (resposta.data ?? []).map(t => this.paraMusica(t))));
  }

  getMusica(id: number) {
    return this.http.get<any>(this.apiURL + '/faixas/' + id)
      .pipe(map(t => this.paraMusica(t)));
  }

  private paraMusica(t: any): Musica {
    const musica = new Musica();
    musica.id = t.id;
    musica.nome = t.title;
    musica.album = t.album?.title ?? '';
    musica.capa = t.album?.cover_small ?? '';
    musica.duracao = t.duration ?? 0;
    musica.urlArquivo = t.preview || null;
    musica.artista = { id: t.artist?.id ?? 0, nome: t.artist?.name ?? '' };
    return musica;
  }

  private paraGenero(g: any): Genero {
    const genero = new Genero();
    genero.id = g.id;
    genero.nome = g.name;
    return genero;
  }

  private paraPlaylist(p: any): Playlist {
    const playlist = new Playlist();
    playlist.id = p.id;
    playlist.nome = p.title;
    playlist.capa = p.picture_medium ?? '';
    playlist.totalMusicas = p.nb_tracks ?? 0;
    return playlist;
  }
}
