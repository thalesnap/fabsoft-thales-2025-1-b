import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LikedSongsComponent } from './liked-songs.component';

describe('LikedSongsComponent', () => {
  let component: LikedSongsComponent;
  let fixture: ComponentFixture<LikedSongsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LikedSongsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LikedSongsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('formata a duração em minutos e segundos', () => {
    expect(component.formatarDuracao(65)).toBe('1:05');
  });
});
