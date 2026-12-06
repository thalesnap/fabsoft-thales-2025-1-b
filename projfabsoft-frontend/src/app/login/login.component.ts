import { Component } from '@angular/core';
import { NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { UsuarioService } from '../service/usuario.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
  imports: [FormsModule, RouterLink, NgIf]
})
export class LoginComponent {
  email: string = '';
  senha: string = '';
  erro: string = '';

  constructor(
    private usuarioService: UsuarioService,
    private router: Router
  ) {}

  login() {
    if (!this.email || !this.senha) {
      this.erro = 'Preencha todos os campos!';
      return;
    }
    this.usuarioService.login(this.email, this.senha).subscribe({
      next: usuario => {
        localStorage.setItem('currentUserId', usuario.id.toString());
        this.router.navigate(['/player']);
      },
      error: err => {
        this.erro = err.status === 401
          ? 'Email ou senha incorretos.'
          : 'Não foi possível conectar ao servidor.';
      }
    });
  }
}
