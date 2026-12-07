import { Component, OnInit } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { MusicaService } from '../service/musica.service';
import { PlayerService } from '../service/player.service';
import { Musica } from '../model/musica';

@Component({
  selector: 'app-liked-songs',
  imports: [NgFor, NgIf],
  templateUrl: './liked-songs.component.html',
  styleUrl: './liked-songs.component.css'
})
export class LikedSongsComponent implements OnInit {
  musicas: Musica[] = [];
  idsCurtidos: number[] = [];
  musicaTocando: Musica | null = null;
  carregando: boolean = true;

  constructor(
    private musicaService: MusicaService,
    private playerService: PlayerService
  ) {
    this.playerService.curtidas$
      .pipe(takeUntilDestroyed())
      .subscribe(ids => this.idsCurtidos = ids);
    this.playerService.musicaTocando$
      .pipe(takeUntilDestroyed())
      .subscribe(musica => this.musicaTocando = musica);
  }

  ngOnInit() {
    this.musicaService.getMusicas().subscribe({
      next: musicas => {
        this.musicas = musicas;
        this.carregando = false;
      },
      error: () => this.carregando = false
    });
  }

  get musicasCurtidas(): Musica[] {
    return this.musicas.filter(m => this.idsCurtidos.includes(m.id));
  }

  tocar(musica: Musica) {
    this.playerService.tocar(musica, this.musicasCurtidas);
  }

  descurtirMusica(musica: Musica) {
    this.playerService.descurtir(musica);
  }
}
