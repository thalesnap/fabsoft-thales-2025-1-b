package br.univille.projfabsoft.service.impl;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import br.univille.projfabsoft.entity.Genero;
import br.univille.projfabsoft.repository.GeneroRepository;
import br.univille.projfabsoft.service.GeneroService;

@Service
public class GeneroServiceImpl implements GeneroService {

    @Autowired
    private GeneroRepository repository;

    @Override
    public Genero save(Genero genero) {
        return repository.save(genero);
    }

    @Override
    public List<Genero> getAll() {
        return repository.findAll();
    }

    @Override
    public Genero getById(Long id) {
        return repository.findById(id).orElse(null);
    }

    @Override
    public Genero delete(Long id) {
        var genero = getById(id);
        if (genero != null)
            repository.deleteById(id);
        return genero;
    }
}
