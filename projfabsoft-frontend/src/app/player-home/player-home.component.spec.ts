import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { PlayerHomeComponent } from './player-home.component';

describe('PlayerHomeComponent', () => {
  let component: PlayerHomeComponent;
  let fixture: ComponentFixture<PlayerHomeComponent>;
  let httpMock: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PlayerHomeComponent],
      providers: [provideHttpClient(), provideHttpClientTesting()]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PlayerHomeComponent);
    component = fixture.componentInstance;
    httpMock = TestBed.inject(HttpTestingController);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('ao abrir pede as mais tocadas e os gêneros', () => {
    httpMock.expectOne(r => r.url.endsWith('/generos'));
    const top = httpMock.expectOne(r => r.url.endsWith('/top'));

    expect(top.request.params.get('genero')).toBe('0');
  });

  it('com texto busca pelo texto', () => {
    component.termoBusca = 'queen';
    component.carregar();

    httpMock.expectOne(r => r.url.endsWith('/busca') && r.params.get('q') === 'queen');
  });

  it('escolher um gênero pede as mais tocadas dele', () => {
    component.selecionarGenero({ id: 152, nome: 'Rock' });

    httpMock.expectOne(r => r.url.endsWith('/top') && r.params.get('genero') === '152');
  });

  it('no modo playlists busca playlists', () => {
    component.mudarModo('playlists');

    httpMock.expectOne(r => r.url.endsWith('/playlists'));
  });

  it('formata a duração em minutos e segundos', () => {
    expect(component.formatarDuracao(65)).toBe('1:05');
    expect(component.formatarDuracao(355)).toBe('5:55');
  });
});
