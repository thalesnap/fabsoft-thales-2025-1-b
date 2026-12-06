package br.univille.projfabsoft.service.impl;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import br.univille.projfabsoft.entity.Usuario;
import br.univille.projfabsoft.repository.UsuarioRepository;
import br.univille.projfabsoft.service.UsuarioService;

@Service
public class UsuarioServiceImpl implements UsuarioService {

    @Autowired
    private UsuarioRepository repository;

    @Override
    public Usuario save(Usuario usuario) {
        return repository.save(usuario);
    }

    @Override
    public List<Usuario> getAll() {
        return repository.findAll();
    }

    @Override
    public Usuario getById(Long id) {
        return repository.findById(id).orElse(null);
    }

    @Override
    public Usuario getByEmail(String email) {
        return repository.findByEmail(email);
    }

    @Override
    public Usuario delete(Long id) {
        var usuario = getById(id);
        if (usuario != null)
            repository.deleteById(id);
        return usuario;
    }
}
