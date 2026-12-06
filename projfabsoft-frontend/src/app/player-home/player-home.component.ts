import { Component } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { PlayerService } from '../service/player.service';
import { Faixa } from '../model/faixa';

@Component({
  selector: 'app-player-home',
  imports: [NgFor, NgIf, FormsModule],
  templateUrl: './player-home.component.html',
  styleUrl: './player-home.component.css'
})
export class PlayerHomeComponent {
  musicas: Faixa[] = [
    {
      titulo: 'Instant Crush',
      artista: 'Daft Punk',
      album: 'Random Access Memories',
      urlAudio: 'assets/DaftPunk-InstantCrush.mp3'
    },
    {
      titulo: 'One',
      artista: 'Metallica',
      album: 'And Justice For All',
      urlAudio: 'assets/Metallica-One.mp3'
    },
    {
      titulo: 'Quase Sem Querer',
      artista: 'Legião Urbana',
      album: 'As Quatro Estações',
      urlAudio: 'assets/QuaseSemQuerer.mp3'
    },
    {
      titulo: 'Time to Pretend',
      artista: 'MGMT',
      album: 'Oracular Spectacular',
      urlAudio: 'assets/TimeToPretend.mp3'
    },
    {
      titulo: 'Space Song',
      artista: 'Beach House',
      album: 'Depression Cherry',
      urlAudio: 'assets/SpaceSong.mp3'
    }
  ];

  musicaTocando: Faixa | null = null;
  searchTerm: string = '';

  constructor(private playerService: PlayerService) {
    this.playerService.musicaTocando$
      .pipe(takeUntilDestroyed())
      .subscribe(faixa => this.musicaTocando = faixa);
  }

  get musicasFiltradas() {
    const term = this.searchTerm.trim().toLowerCase();
    if (!term) return this.musicas;
    return this.musicas.filter(m =>
      m.titulo.toLowerCase().includes(term) ||
      m.artista.toLowerCase().includes(term)
    );
  }

  tocar(faixa: Faixa) {
    this.playerService.setMusicaTocando(faixa);
  }

  estaCurtida(faixa: Faixa) {
    return this.playerService.estaCurtida(faixa);
  }

  alternarCurtida(faixa: Faixa) {
    if (this.estaCurtida(faixa)) {
      this.playerService.descurtir(faixa);
    } else {
      this.playerService.curtir(faixa);
    }
  }
}
