package br.univille.projfabsoft.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import br.univille.projfabsoft.entity.Artista;

public interface ArtistaRepository
    extends JpaRepository<Artista, Long> {

}
