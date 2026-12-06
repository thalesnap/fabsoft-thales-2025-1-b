import { Component, ViewChild, ElementRef } from '@angular/core';
import { NgIf } from '@angular/common';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Router, RouterModule } from '@angular/router';
import { PlayerService } from '../service/player.service';
import { Faixa } from '../model/faixa';

@Component({
  selector: 'app-player',
  imports: [NgIf, RouterModule],
  templateUrl: './player.component.html',
  styleUrl: './player.component.css'
})
export class PlayerComponent {
  musicaTocando: Faixa | null = null;

  @ViewChild('audioPlayer') audioPlayer!: ElementRef<HTMLAudioElement>;

  constructor(
    private playerService: PlayerService,
    private router: Router
  ) {
    this.playerService.musicaTocando$
      .pipe(takeUntilDestroyed())
      .subscribe(faixa => {
        this.musicaTocando = faixa;
        if (faixa && this.audioPlayer) {
          setTimeout(() => {
            this.audioPlayer.nativeElement.load();
            this.audioPlayer.nativeElement.play();
          }, 0);
        }
      });
  }

  sair() {
    localStorage.removeItem('currentUserId');
    this.router.navigate(['/']);
  }
}
