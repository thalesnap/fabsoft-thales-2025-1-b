import { Component, ViewChild, ElementRef } from '@angular/core';
import { NgIf } from '@angular/common';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Router, RouterModule } from '@angular/router';
import { PlayerService } from '../service/player.service';
import { DeezerService } from '../service/deezer.service';
import { Musica } from '../model/musica';

@Component({
  selector: 'app-player',
  imports: [NgIf, RouterModule],
  templateUrl: './player.component.html',
  styleUrl: './player.component.css'
})
export class PlayerComponent {
  musicaTocando: Musica | null = null;
  private jaRenovou: boolean = false;

  @ViewChild('audioPlayer') audioPlayer!: ElementRef<HTMLAudioElement>;

  constructor(
    private playerService: PlayerService,
    private deezerService: DeezerService,
    private router: Router
  ) {
    this.playerService.iniciar();
    this.playerService.musicaTocando$
      .pipe(takeUntilDestroyed())
      .subscribe(musica => {
        this.musicaTocando = musica;
        this.jaRenovou = false;
        if (musica && this.audioPlayer) {
          this.iniciarAudio();
        }
      });
  }

  get urlAudio() {
    return this.musicaTocando?.urlArquivo ?? '';
  }

  // o link da prévia vence depois de um tempo, então pede um novo (só uma vez por música)
  renovarLink() {
    if (!this.musicaTocando || this.jaRenovou) {
      return;
    }
    this.jaRenovou = true;
    const musica = this.musicaTocando;
    this.deezerService.getMusica(musica.id).subscribe(atualizada => {
      musica.urlArquivo = atualizada.urlArquivo;
      if (this.musicaTocando === musica) {
        this.iniciarAudio();
      }
    });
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

  private iniciarAudio() {
    setTimeout(() => {
      this.audioPlayer.nativeElement.load();
      // dá erro se a pessoa trocar de música muito rápido, pode ignorar
      this.audioPlayer.nativeElement.play().catch(() => {});
    }, 0);
  }
}
