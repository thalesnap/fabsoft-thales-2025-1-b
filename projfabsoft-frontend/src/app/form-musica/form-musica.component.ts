import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute, RouterLink } from '@angular/router';
import { Musica } from '../model/musica';
import { MusicaService } from '../service/musica.service';

@Component({
  selector: 'app-form-musica',
  imports: [FormsModule, RouterLink],
  templateUrl: './form-musica.component.html',
  styleUrl: './form-musica.component.css'
})
export class FormMusicaComponent {
  musica: Musica = new Musica();

  constructor(
    private musicaService: MusicaService,
    private router: Router,
    private activeRouter: ActivatedRoute
  ) {
    const id = this.activeRouter.snapshot.paramMap.get('id');
    if (id) {
      this.musicaService.getMusicaById(+id).subscribe(musica => {
        this.musica = musica;
      });
    }
  }

  salvar() {
    this.musicaService.saveMusica(this.musica).subscribe({
      next: () => this.router.navigate(['musicas']),
      error: err => {
        console.error('Erro ao salvar música:', err);
        alert('Falha ao salvar a música.');
      }
    });
  }
}
