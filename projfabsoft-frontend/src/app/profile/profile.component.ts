import { Component, OnInit } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Usuario } from '../model/usuario';
import { UsuarioService } from '../service/usuario.service';
import { PlayerService } from '../service/player.service';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.css'
})
export class ProfileComponent implements OnInit {
  usuario: Usuario = new Usuario();
  totalCurtidas: number = 0;

  constructor(
    private usuarioService: UsuarioService,
    private playerService: PlayerService
  ) {
    this.playerService.curtidas$
      .pipe(takeUntilDestroyed())
      .subscribe(lista => this.totalCurtidas = lista.length);
  }

  ngOnInit() {
    const id = localStorage.getItem('currentUserId');
    if (id) {
      this.usuarioService.getUsuarioById(+id).subscribe(usuario => {
        this.usuario = usuario;
      });
    }
  }

  get inicial() {
    return (this.usuario.nome || '?').charAt(0).toUpperCase();
  }
}
