package br.univille.projfabsoft.service;

import java.util.List;

import br.univille.projfabsoft.entity.Usuario;

public interface UsuarioService {
    Usuario save(Usuario usuario);
    List<Usuario> getAll();
    Usuario getById(Long id);
    Usuario getByEmail(String email);
    Usuario delete(Long id);
}
