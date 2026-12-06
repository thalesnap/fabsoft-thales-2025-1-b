import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { NgFor } from '@angular/common';
import { Router } from '@angular/router';
import * as bootstrap from 'bootstrap';
import { Musica } from '../model/musica';
import { MusicaService } from '../service/musica.service';
import { environment } from '../../environments/environment';

@Component({
  selector: 'app-musica',
  templateUrl: './musica.component.html',
  imports: [NgFor],
  styleUrl: './musica.component.css'
})
export class MusicaComponent implements OnInit {
  listaMusicas: Musica[] = [];

  @ViewChild('myModal') modalElement!: ElementRef;
  private modal!: bootstrap.Modal;
  private musicaSelecionada!: Musica;

  constructor(private musicaService: MusicaService, private router: Router) {}

  ngOnInit() {
    this.carregarMusicas();
  }

  carregarMusicas() {
    this.musicaService.getMusicas().subscribe(musicas => {
      this.listaMusicas = musicas;
    });
  }

  novo() {
    this.router.navigate(['musicas/novo']);
  }

  alterar(musica: Musica) {
    this.router.navigate(['musicas/alterar', musica.id]);
  }

  ouvir(musica: Musica) {
    window.open(environment.apiUrl + musica.urlArquivo);
  }

  abrirConfirmacao(musica: Musica) {
    this.musicaSelecionada = musica;
    this.modal = bootstrap.Modal.getOrCreateInstance(this.modalElement.nativeElement);
    this.modal.show();
  }

  fecharConfirmacao() {
    this.modal.hide();
  }

  confirmarExclusao() {
    this.musicaService.excluirMusica(this.musicaSelecionada.id).subscribe({
      next: () => {
        this.fecharConfirmacao();
        this.carregarMusicas();
      },
      error: err => console.error('Erro ao excluir música:', err)
    });
  }
}
