import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Faixa } from '../model/faixa';

@Injectable({
  providedIn: 'root'
})
export class PlayerService {
  private musicaTocandoSubject = new BehaviorSubject<Faixa | null>(null);
  musicaTocando$ = this.musicaTocandoSubject.asObservable();

  private likedSongsSubject = new BehaviorSubject<Faixa[]>(this.carregarCurtidas());
  likedSongs$ = this.likedSongsSubject.asObservable();

  setMusicaTocando(faixa: Faixa) {
    this.musicaTocandoSubject.next(faixa);
  }

  estaCurtida(faixa: Faixa): boolean {
    return this.likedSongsSubject.value.some(f => f.urlAudio === faixa.urlAudio);
  }

  curtir(faixa: Faixa) {
    if (this.estaCurtida(faixa)) {
      return;
    }
    this.salvarCurtidas([...this.likedSongsSubject.value, faixa]);
  }

  descurtir(faixa: Faixa) {
    this.salvarCurtidas(this.likedSongsSubject.value.filter(f => f.urlAudio !== faixa.urlAudio));
  }

  private salvarCurtidas(lista: Faixa[]) {
    localStorage.setItem('musicasCurtidas', JSON.stringify(lista));
    this.likedSongsSubject.next(lista);
  }

  private carregarCurtidas(): Faixa[] {
    try {
      return JSON.parse(localStorage.getItem('musicasCurtidas') || '[]');
    } catch {
      return [];
    }
  }
}
