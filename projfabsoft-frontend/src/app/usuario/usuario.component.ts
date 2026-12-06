import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { NgFor } from '@angular/common';
import { Router } from '@angular/router';
import * as bootstrap from 'bootstrap';
import { UsuarioService } from '../service/usuario.service';
import { Usuario } from '../model/usuario';

@Component({
  selector: 'app-usuario',
  imports: [NgFor],
  templateUrl: './usuario.component.html',
  styleUrl: './usuario.component.css'
})
export class UsuarioComponent implements OnInit {
  listaUsuarios: Usuario[] = [];

  @ViewChild('myModal') modalElement!: ElementRef;
  private modal!: bootstrap.Modal;
  private usuarioSelecionado!: Usuario;

  constructor(
    private usuarioService: UsuarioService,
    private router: Router
  ) { }

  ngOnInit() {
    this.carregarUsuarios();
  }

  carregarUsuarios() {
    this.usuarioService.getUsuarios().subscribe(usuarios => {
      this.listaUsuarios = usuarios;
    });
  }

  novo() {
    this.router.navigate(['usuarios/novo']);
  }

  alterar(usuario: Usuario) {
    this.router.navigate(['usuarios/alterar', usuario.id]);
  }

  abrirConfirmacao(usuario: Usuario) {
    this.usuarioSelecionado = usuario;
    this.modal = bootstrap.Modal.getOrCreateInstance(this.modalElement.nativeElement);
    this.modal.show();
  }

  fecharConfirmacao() {
    this.modal.hide();
  }

  confirmarExclusao() {
    this.usuarioService.excluirUsuario(this.usuarioSelecionado.id).subscribe({
      next: () => {
        this.fecharConfirmacao();
        this.carregarUsuarios();
      },
      error: err => console.error('Erro ao excluir usuário:', err)
    });
  }
}
