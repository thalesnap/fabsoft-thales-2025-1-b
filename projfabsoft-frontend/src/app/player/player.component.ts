import { Component, ViewChild, ElementRef } from '@angular/core';
import { NgIf } from '@angular/common';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Router, RouterModule } from '@angular/router';
import { PlayerService } from '../service/player.service';
import { Musica } from '../model/musica';
import { environment } from '../../environments/environment';

@Component({
  selector: 'app-player',
  imports: [NgIf, RouterModule],
  templateUrl: './player.component.html',
  styleUrl: './player.component.css'
})
export class PlayerComponent {
  musicaTocando: Musica | null = null;

  @ViewChild('audioPlayer') audioPlayer!: ElementRef<HTMLAudioElement>;

  constructor(
    private playerService: PlayerService,
    private router: Router
  ) {
    this.playerService.iniciar();
    this.playerService.musicaTocando$
      .pipe(takeUntilDestroyed())
      .subscribe(musica => {
        this.musicaTocando = musica;
        if (musica && this.audioPlayer) {
          setTimeout(() => {
            this.audioPlayer.nativeElement.load();
            // dá erro se a pessoa trocar de música muito rápido, pode ignorar
            this.audioPlayer.nativeElement.play().catch(() => {});
          }, 0);
        }
      });
  }

  get urlAudio() {
    return environment.apiUrl + (this.musicaTocando?.urlArquivo ?? '');
  }

  anterior() {
    this.playerService.anterior();
  }

  proxima() {
    this.playerService.proxima();
  }

  sair() {
    localStorage.removeItem('currentUserId');
    this.router.navigate(['/']);
  }
}
