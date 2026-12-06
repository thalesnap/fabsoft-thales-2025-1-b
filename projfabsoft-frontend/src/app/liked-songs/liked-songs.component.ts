import { Component } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { PlayerService } from '../service/player.service';
import { Faixa } from '../model/faixa';

@Component({
  selector: 'app-liked-songs',
  imports: [NgFor, NgIf],
  templateUrl: './liked-songs.component.html',
  styleUrl: './liked-songs.component.css'
})
export class LikedSongsComponent {
  likedSongs: Faixa[] = [];
  musicaTocando: Faixa | null = null;

  constructor(private playerService: PlayerService) {
    this.playerService.likedSongs$
      .pipe(takeUntilDestroyed())
      .subscribe(lista => this.likedSongs = lista);
    this.playerService.musicaTocando$
      .pipe(takeUntilDestroyed())
      .subscribe(faixa => this.musicaTocando = faixa);
  }

  tocar(faixa: Faixa) {
    this.playerService.setMusicaTocando(faixa);
  }

  descurtirMusica(faixa: Faixa) {
    this.playerService.descurtir(faixa);
  }
}
