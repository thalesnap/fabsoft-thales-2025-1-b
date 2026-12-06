import { Component, OnInit } from '@angular/core';
import { Usuario } from '../model/usuario';
import { UsuarioService } from '../service/usuario.service';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.css'
})
export class ProfileComponent implements OnInit {
  usuario: Usuario = new Usuario();

  constructor(private usuarioService: UsuarioService) {}

  ngOnInit() {
    const id = localStorage.getItem('currentUserId');
    if (id) {
      this.usuarioService.getUsuarioById(+id).subscribe(usuario => {
        this.usuario = usuario;
      });
    }
  }
}
