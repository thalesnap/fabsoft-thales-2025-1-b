import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Usuario } from '../model/usuario';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class UsuarioService {
  apiURL = environment.apiUrl + '/api/v1/usuarios';

  constructor(private http: HttpClient) { }

  getUsuarios() {
    return this.http.get<Usuario[]>(this.apiURL);
  }

  saveUsuario(usuario: Usuario) {
    if (usuario.id) {
      return this.http.put<Usuario>(this.apiURL + '/' + usuario.id, usuario);
    }
    return this.http.post<Usuario>(this.apiURL, usuario);
  }

  getUsuarioById(id: number) {
    return this.http.get<Usuario>(this.apiURL + '/' + id);
  }

  excluirUsuario(id: number) {
    return this.http.delete<Usuario>(this.apiURL + '/' + id);
  }

  login(email: string, senha: string) {
    return this.http.post<Usuario>(this.apiURL + '/login', { email, senha });
  }
}
