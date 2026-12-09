import { TestBed } from '@angular/core/testing';

import { PlayerService } from './player.service';
import { Musica } from '../model/musica';

describe('PlayerService', () => {
  let service: PlayerService;

  function criarMusica(id: number, urlArquivo: string | null): Musica {
    const musica = new Musica();
    musica.id = id;
    musica.nome = 'Música ' + id;
    musica.urlArquivo = urlArquivo;
    return musica;
  }

  const musicas = [
    criarMusica(1, 'https://exemplo.com/a.mp3'),
    criarMusica(2, null),
    criarMusica(3, 'https://exemplo.com/c.mp3')
  ];

  beforeEach(() => {
    localStorage.clear();
    localStorage.setItem('currentUserId', '1');
    TestBed.configureTestingModule({});
    service = TestBed.inject(PlayerService);
    service.iniciar();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('não deve curtir a mesma música duas vezes', () => {
    service.curtir(musicas[0]);
    service.curtir(musicas[0]);

    let curtidas: Musica[] = [];
    service.curtidas$.subscribe(lista => curtidas = lista);

    expect(curtidas.length).toBe(1);
    expect(curtidas[0].id).toBe(1);
  });

  it('deve remover a música ao descurtir', () => {
    service.curtir(musicas[0]);
    service.descurtir(musicas[0]);

    expect(service.estaCurtida(musicas[0])).toBeFalse();
  });

  it('cada usuário tem as suas curtidas', () => {
    service.curtir(musicas[0]);

    localStorage.setItem('currentUserId', '2');
    service.iniciar();

    expect(service.estaCurtida(musicas[0])).toBeFalse();
  });

  it('as curtidas continuam depois de entrar de novo', () => {
    service.curtir(musicas[0]);

    service.iniciar();

    expect(service.estaCurtida(musicas[0])).toBeTrue();
  });

  it('não deve tocar música sem prévia', () => {
    let tocando = null as Musica | null;
    service.musicaTocando$.subscribe(m => tocando = m);

    service.tocar(musicas[1], musicas);

    expect(tocando).toBeNull();
  });

  it('próxima deve pular as músicas sem prévia', () => {
    let tocando = null as Musica | null;
    service.musicaTocando$.subscribe(m => tocando = m);

    service.tocar(musicas[0], musicas);
    service.proxima();

    expect(tocando!.id).toBe(3);
  });
});
