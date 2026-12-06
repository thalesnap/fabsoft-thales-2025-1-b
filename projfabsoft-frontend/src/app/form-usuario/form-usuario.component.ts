import { Component } from '@angular/core';
import { NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute, RouterLink } from '@angular/router';
import { Usuario } from '../model/usuario';
import { UsuarioService } from '../service/usuario.service';

@Component({
  selector: 'app-form-usuario',
  imports: [FormsModule, RouterLink, NgIf],
  templateUrl: './form-usuario.component.html',
  styleUrl: './form-usuario.component.css'
})
export class FormUsuarioComponent {
  usuario: Usuario = new Usuario();
  erro: string = '';

  constructor(
    private usuarioService: UsuarioService,
    private router: Router,
    private activeRouter: ActivatedRoute
  ) {
    const id = this.activeRouter.snapshot.paramMap.get('id');
    if (id) {
      this.usuarioService.getUsuarioById(+id).subscribe(usuario => {
        this.usuario = usuario;
      });
    }
  }

  salvar() {
    const cadastroNovo = !this.usuario.id;
    this.usuarioService.saveUsuario(this.usuario).subscribe({
      next: () => {
        // conta nova vai para o login, edição volta para a lista
        this.router.navigate([cadastroNovo ? '/login' : '/usuarios']);
      },
      error: err => {
        this.erro = err.status === 409
          ? 'Esse email já está cadastrado.'
          : 'Erro ao salvar o usuário.';
      }
    });
  }
}
