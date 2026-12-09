import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';

import { DeezerService } from './deezer.service';
import { Musica } from '../model/musica';

describe('DeezerService', () => {
  let service: DeezerService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()]
    });
    service = TestBed.inject(DeezerService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('converte a resposta da busca em músicas', () => {
    let musicas: Musica[] = [];
    service.buscarMusicas('queen').subscribe(lista => musicas = lista);

    const req = httpMock.expectOne(r => r.url.endsWith('/busca') && r.params.get('q') === 'queen');
    req.flush({
      data: [{
        id: 7,
        title: 'Bohemian Rhapsody',
        duration: 355,
        preview: 'https://exemplo.com/preview.mp3',
        artist: { id: 1, name: 'Queen' },
        album: { title: 'A Night at the Opera', cover_small: 'https://exemplo.com/capa.jpg' }
      }]
    });

    expect(musicas.length).toBe(1);
    expect(musicas[0].nome).toBe('Bohemian Rhapsody');
    expect(musicas[0].artista!.nome).toBe('Queen');
    expect(musicas[0].album).toBe('A Night at the Opera');
    expect(musicas[0].duracao).toBe(355);
    expect(musicas[0].urlArquivo).toBe('https://exemplo.com/preview.mp3');
  });

  it('música sem prévia fica com urlArquivo nulo', () => {
    let musicas: Musica[] = [];
    service.getMusicas().subscribe(lista => musicas = lista);

    httpMock.expectOne(r => r.url.endsWith('/top')).flush({
      data: [{ id: 8, title: 'Sem prévia', preview: '', artist: { id: 1, name: 'Alguém' } }]
    });

    expect(musicas[0].urlArquivo).toBeNull();
  });

  it('resposta sem data vira lista vazia', () => {
    let musicas: Musica[] = [{ id: 1 } as Musica];
    service.getMusicas().subscribe(lista => musicas = lista);

    httpMock.expectOne(r => r.url.endsWith('/top')).flush({ error: { code: 4 } });

    expect(musicas).toEqual([]);
  });

  it('não lista o gênero "todos" (id 0)', () => {
    let nomes: string[] = [];
    service.getGeneros().subscribe(lista => nomes = lista.map(g => g.nome));

    httpMock.expectOne(r => r.url.endsWith('/generos')).flush({
      data: [{ id: 0, name: 'Todos' }, { id: 152, name: 'Rock' }]
    });

    expect(nomes).toEqual(['Rock']);
  });
});
