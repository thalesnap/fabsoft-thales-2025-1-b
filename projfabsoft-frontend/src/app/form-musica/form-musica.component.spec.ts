import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { FormMusicaComponent } from './form-musica.component';

describe('FormMusicaComponent', () => {
  let component: FormMusicaComponent;
  let fixture: ComponentFixture<FormMusicaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormMusicaComponent],
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormMusicaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
