import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { PlayerHomeComponent } from './player-home.component';
import { Musica } from '../model/musica';
import { Playlist } from '../model/playlist';

describe('PlayerHomeComponent', () => {
  let component: PlayerHomeComponent;
  let fixture: ComponentFixture<PlayerHomeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PlayerHomeComponent],
      providers: [provideHttpClient(), provideHttpClientTesting()]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PlayerHomeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('busca', () => {
    function criarMusica(id: number, nome: string, artista: string, genero: string): Musica {
      const musica = new Musica();
      musica.id = id;
      musica.nome = nome;
      musica.artista = { id: id, nome: artista };
      musica.genero = { id: id, nome: genero };
      return musica;
    }

    beforeEach(() => {
      component.musicas = [
        criarMusica(1, 'Quase Sem Querer', 'Legião Urbana', 'Rock Nacional'),
        criarMusica(2, 'One', 'Metallica', 'Metal'),
        criarMusica(3, 'Take Five', 'Dave Brubeck Quartet', 'Jazz')
      ];
      const playlist = new Playlist();
      playlist.nome = 'Noite de Jazz';
      playlist.musicas = [component.musicas[2]];
      component.playlists = [playlist];
    });

    it('sem termo mostra todas', () => {
      expect(component.musicasFiltradas.length).toBe(3);
    });

    it('acha pelo nome da música', () => {
      component.termoBusca = 'one';
      expect(component.musicasFiltradas.map(m => m.id)).toEqual([2]);
    });

    it('acha pelo artista sem precisar de acento', () => {
      component.termoBusca = 'legiao';
      expect(component.musicasFiltradas.map(m => m.id)).toEqual([1]);
    });

    it('acha pelo gênero', () => {
      component.termoBusca = 'metal';
      expect(component.musicasFiltradas.map(m => m.id)).toEqual([2]);
    });

    it('acha pelo nome da playlist', () => {
      component.termoBusca = 'noite';
      expect(component.musicasFiltradas.map(m => m.id)).toEqual([3]);
    });

    it('filtra pelo gênero escolhido', () => {
      component.generoSelecionado = 'Jazz';
      expect(component.musicasFiltradas.map(m => m.id)).toEqual([3]);
    });
  });
});
