package br.univille.projfabsoft.service.impl;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import br.univille.projfabsoft.entity.Artista;
import br.univille.projfabsoft.repository.ArtistaRepository;
import br.univille.projfabsoft.service.ArtistaService;

@Service
public class ArtistaServiceImpl implements ArtistaService {

    @Autowired
    private ArtistaRepository repository;

    @Override
    public Artista save(Artista artista) {
        return repository.save(artista);
    }

    @Override
    public List<Artista> getAll() {
        return repository.findAll();
    }

    @Override
    public Artista getById(Long id) {
        return repository.findById(id).orElse(null);
    }

    @Override
    public Artista delete(Long id) {
        var artista = getById(id);
        if (artista != null)
            repository.deleteById(id);
        return artista;
    }
}
