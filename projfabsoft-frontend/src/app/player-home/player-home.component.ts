import { Component, OnInit } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Subscription } from 'rxjs';
import { DeezerService } from '../service/deezer.service';
import { PlayerService } from '../service/player.service';
import { Musica } from '../model/musica';
import { Genero } from '../model/genero';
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
  generos: Genero[] = [];
  playlistAberta: Playlist | null = null;
  musicaTocando: Musica | null = null;
  modo: 'musicas' | 'playlists' = 'musicas';
  termoBusca: string = '';
  generoSelecionado: Genero | null = null;
  carregando: boolean = false;
  erro: string = '';

  private timer: any;
  private busca: Subscription | null = null;

  constructor(
    private deezerService: DeezerService,
    private playerService: PlayerService
  ) {
    this.playerService.musicaTocando$
      .pipe(takeUntilDestroyed())
      .subscribe(musica => this.musicaTocando = musica);
  }

  ngOnInit() {
    this.deezerService.getGeneros().subscribe(generos => {
      this.generos = generos;
    });
    this.carregar();
  }

  // busca na Deezer pelo que está escolhido na tela
  carregar() {
    const termo = this.termoBusca.trim();
    this.carregando = true;
    this.erro = '';
    this.busca?.unsubscribe();

    if (this.modo === 'musicas') {
      const chamada = termo
        ? this.deezerService.buscarMusicas(termo)
        : this.deezerService.getMusicas(this.generoSelecionado?.id ?? 0);
      this.busca = chamada.subscribe({
        next: musicas => {
          this.musicas = musicas;
          this.carregando = false;
        },
        error: () => this.mostrarErro()
      });
    } else {
      this.busca = this.deezerService.getPlaylists(termo).subscribe({
        next: playlists => {
          this.playlists = playlists;
          this.carregando = false;
        },
        error: () => this.mostrarErro()
      });
    }
  }

  // chamado enquanto digita, espera um pouco para não buscar a cada letra
  buscar() {
    clearTimeout(this.timer);
    this.timer = setTimeout(() => {
      this.generoSelecionado = null;
      this.playlistAberta = null;
      this.carregar();
    }, 400);
  }

  mudarModo(modo: 'musicas' | 'playlists') {
    this.modo = modo;
    this.playlistAberta = null;
    this.carregar();
  }

  selecionarGenero(genero: Genero | null) {
    this.generoSelecionado = genero;
    this.termoBusca = '';
    this.carregar();
  }

  abrirPlaylist(playlist: Playlist) {
    this.playlistAberta = playlist;
    this.carregando = true;
    this.erro = '';
    this.busca?.unsubscribe();
    this.busca = this.deezerService.getMusicasDaPlaylist(playlist.id).subscribe({
      next: musicas => {
        this.musicas = musicas;
        this.carregando = false;
      },
      error: () => this.mostrarErro()
    });
  }

  voltarParaPlaylists() {
    this.playlistAberta = null;
  }

  tocar(musica: Musica) {
    this.playerService.tocar(musica, this.musicas);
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

  formatarDuracao(segundos: number): string {
    const minutos = Math.floor(segundos / 60);
    const resto = segundos % 60;
    return minutos + ':' + (resto < 10 ? '0' : '') + resto;
  }

  private mostrarErro() {
    this.erro = 'Não foi possível carregar da Deezer. O backend está rodando e com internet?';
    this.carregando = false;
  }
}
