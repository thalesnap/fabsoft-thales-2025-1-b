package br.univille.projfabsoft.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import br.univille.projfabsoft.entity.Artista;
import br.univille.projfabsoft.service.ArtistaService;

@RestController
@RequestMapping("/api/v1/artistas")
public class ArtistaController {

    @Autowired
    private ArtistaService service;

    @Autowired
    private PasswordEncoder encoder;

    @GetMapping
    public ResponseEntity<List<Artista>> getArtistas() {
        var listaArtistas = service.getAll();
        return new ResponseEntity<>(listaArtistas, HttpStatus.OK);
    }

    @GetMapping("/{id}")
    public ResponseEntity<Artista> getArtistaId(@PathVariable Long id) {
        var artista = service.getById(id);
        if (artista == null) {
            return ResponseEntity.notFound().build();
        }
        return new ResponseEntity<>(artista, HttpStatus.OK);
    }

    @PostMapping
    public ResponseEntity<Artista> postArtista(@RequestBody Artista artista) {
        if (artista.getId() != 0 || estaVazio(artista.getNome()) || estaVazio(artista.getSenha())) {
            return ResponseEntity.badRequest().build();
        }
        artista.setSenha(encoder.encode(artista.getSenha()));
        var salvo = service.save(artista);
        return new ResponseEntity<>(salvo, HttpStatus.CREATED);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Artista> putArtista(@PathVariable Long id, @RequestBody Artista artista) {
        var artistaExistente = service.getById(id);
        if (artistaExistente == null) {
            return ResponseEntity.notFound().build();
        }
        if (estaVazio(artista.getNome())) {
            return ResponseEntity.badRequest().build();
        }
        artista.setId(id);
        // sem senha no corpo, mantém a que já estava salva
        if (estaVazio(artista.getSenha())) {
            artista.setSenha(artistaExistente.getSenha());
        } else {
            artista.setSenha(encoder.encode(artista.getSenha()));
        }
        var salvo = service.save(artista);
        return new ResponseEntity<>(salvo, HttpStatus.OK);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteArtista(@PathVariable Long id) {
        var artistaExistente = service.getById(id);
        if (artistaExistente == null) {
            return ResponseEntity.notFound().build();
        }
        service.delete(id);
        return ResponseEntity.noContent().build();
    }

    private boolean estaVazio(String texto) {
        return texto == null || texto.isBlank();
    }
}
