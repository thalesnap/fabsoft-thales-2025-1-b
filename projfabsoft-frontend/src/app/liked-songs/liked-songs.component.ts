import { Component } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { PlayerService } from '../service/player.service';
import { Musica } from '../model/musica';

@Component({
  selector: 'app-liked-songs',
  imports: [NgFor, NgIf],
  templateUrl: './liked-songs.component.html',
  styleUrl: './liked-songs.component.css'
})
export class LikedSongsComponent {
  musicasCurtidas: Musica[] = [];
  musicaTocando: Musica | null = null;

  constructor(private playerService: PlayerService) {
    this.playerService.curtidas$
      .pipe(takeUntilDestroyed())
      .subscribe(lista => this.musicasCurtidas = lista);
    this.playerService.musicaTocando$
      .pipe(takeUntilDestroyed())
      .subscribe(musica => this.musicaTocando = musica);
  }

  tocar(musica: Musica) {
    this.playerService.tocar(musica, this.musicasCurtidas);
  }

  descurtirMusica(musica: Musica) {
    this.playerService.descurtir(musica);
  }

  formatarDuracao(segundos: number): string {
    const minutos = Math.floor(segundos / 60);
    const resto = segundos % 60;
    return minutos + ':' + (resto < 10 ? '0' : '') + resto;
  }
}
