import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Musica } from '../model/musica';

@Injectable({
  providedIn: 'root'
})
export class PlayerService {
  private musicaTocandoSubject = new BehaviorSubject<Musica | null>(null);
  musicaTocando$ = this.musicaTocandoSubject.asObservable();

  // guarda só os ids das músicas curtidas
  private curtidasSubject = new BehaviorSubject<number[]>([]);
  curtidas$ = this.curtidasSubject.asObservable();

  private fila: Musica[] = [];

  // chamado quando o usuário entra no player
  iniciar() {
    this.fila = [];
    this.musicaTocandoSubject.next(null);
    this.carregarCurtidas();
  }

  tocar(musica: Musica, lista: Musica[]) {
    if (!musica.urlArquivo) {
      return;
    }
    this.fila = lista.filter(m => m.urlArquivo);
    this.musicaTocandoSubject.next(musica);
  }

  proxima() {
    this.mudarMusica(1);
  }

  anterior() {
    this.mudarMusica(-1);
  }

  estaCurtida(musica: Musica): boolean {
    return this.curtidasSubject.value.includes(musica.id);
  }

  curtir(musica: Musica) {
    if (!this.estaCurtida(musica)) {
      this.salvarCurtidas([...this.curtidasSubject.value, musica.id]);
    }
  }

  descurtir(musica: Musica) {
    this.salvarCurtidas(this.curtidasSubject.value.filter(id => id !== musica.id));
  }

  private mudarMusica(passo: number) {
    const atual = this.musicaTocandoSubject.value;
    if (!atual || this.fila.length === 0) {
      return;
    }
    const posicao = this.fila.findIndex(m => m.id === atual.id);
    const nova = (posicao + passo + this.fila.length) % this.fila.length;
    this.musicaTocandoSubject.next(this.fila[nova]);
  }

  // cada usuário tem a sua lista de curtidas no navegador
  private chaveCurtidas(): string {
    return 'curtidas-' + localStorage.getItem('currentUserId');
  }

  private carregarCurtidas() {
    try {
      this.curtidasSubject.next(JSON.parse(localStorage.getItem(this.chaveCurtidas()) || '[]'));
    } catch {
      this.curtidasSubject.next([]);
    }
  }

  private salvarCurtidas(ids: number[]) {
    localStorage.setItem(this.chaveCurtidas(), JSON.stringify(ids));
    this.curtidasSubject.next(ids);
  }
}
