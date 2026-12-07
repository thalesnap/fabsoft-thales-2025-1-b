import { Component, OnInit } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { MusicaService } from '../service/musica.service';
import { PlaylistService } from '../service/playlist.service';
import { PlayerService } from '../service/player.service';
import { Musica } from '../model/musica';
import { Playlist } from '../model/playlist';

@Component({
  selector: 'app-player-home',
  imports: [NgFor, NgIf, FormsModule],
  templateUrl: './player-home.component.html',
  styleUrl: './player-home.component.css'
})
export class PlayerHomeComponent implements OnInit {
  musicas: Musica[] = [];
  playlists: Playlist[] = [];
  generos: string[] = [];
  musicaTocando: Musica | null = null;
  termoBusca: string = '';
  generoSelecionado: string = '';
  carregando: boolean = true;
  erro: string = '';

  constructor(
    private musicaService: MusicaService,
    private playlistService: PlaylistService,
    private playerService: PlayerService
  ) {
    this.playerService.musicaTocando$
      .pipe(takeUntilDestroyed())
      .subscribe(musica => this.musicaTocando = musica);
  }

  ngOnInit() {
    this.musicaService.getMusicas().subscribe({
      next: musicas => {
        this.musicas = musicas;
        this.generos = [...new Set(musicas.map(m => m.genero?.nome ?? ''))]
          .filter(g => g)
          .sort((a, b) => a.localeCompare(b));
        this.carregando = false;
      },
      error: () => {
        this.erro = 'Não foi possível carregar as músicas. O backend está rodando?';
        this.carregando = false;
      }
    });
    this.playlistService.getPlaylists().subscribe(playlists => {
      this.playlists = playlists;
    });
  }

  // busca por música, artista, gênero ou nome de playlist
  get musicasFiltradas(): Musica[] {
    const termo = this.normalizar(this.termoBusca);
    const idsDasPlaylists = this.playlists
      .filter(p => termo && this.normalizar(p.nome).includes(termo))
      .flatMap(p => p.musicas.map(m => m.id));

    return this.musicas.filter(m => {
      if (this.generoSelecionado && m.genero?.nome !== this.generoSelecionado) {
        return false;
      }
      if (!termo) {
        return true;
      }
      return this.normalizar(m.nome).includes(termo)
        || this.normalizar(m.artista?.nome ?? '').includes(termo)
        || this.normalizar(m.genero?.nome ?? '').includes(termo)
        || idsDasPlaylists.includes(m.id);
    });
  }

  tocar(musica: Musica) {
    this.playerService.tocar(musica, this.musicasFiltradas);
  }

  estaCurtida(musica: Musica) {
    return this.playerService.estaCurtida(musica);
  }

  alternarCurtida(musica: Musica) {
    if (this.estaCurtida(musica)) {
      this.playerService.descurtir(musica);
    } else {
      this.playerService.curtir(musica);
    }
  }

  // tira acento e maiúscula para "legiao" achar "Legião"
  private normalizar(texto: string): string {
    return texto.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
  }
}
