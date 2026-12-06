import { TestBed } from '@angular/core/testing';

import { PlayerService } from './player.service';
import { Faixa } from '../model/faixa';

describe('PlayerService', () => {
  let service: PlayerService;

  const faixa: Faixa = {
    titulo: 'One',
    artista: 'Metallica',
    album: 'And Justice For All',
    urlAudio: 'assets/Metallica-One.mp3'
  };

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({});
    service = TestBed.inject(PlayerService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('não deve curtir a mesma música duas vezes', () => {
    service.curtir(faixa);
    service.curtir(faixa);

    let curtidas: Faixa[] = [];
    service.likedSongs$.subscribe(lista => curtidas = lista);

    expect(curtidas.length).toBe(1);
  });

  it('deve remover a música ao descurtir', () => {
    service.curtir(faixa);
    service.descurtir(faixa);

    expect(service.estaCurtida(faixa)).toBeFalse();
  });
});
