package br.univille.projfabsoft.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import br.univille.projfabsoft.entity.Playlist;
import br.univille.projfabsoft.service.PlaylistService;

@RestController
@RequestMapping("/api/v1/playlists")
public class PlaylistController {

    @Autowired
    private PlaylistService service;

    @GetMapping
    public ResponseEntity<List<Playlist>> getPlaylists() {
        var listaPlaylists = service.getAll();
        return new ResponseEntity<>(listaPlaylists, HttpStatus.OK);
    }

    @GetMapping("/{id}")
    public ResponseEntity<Playlist> getPlaylistId(@PathVariable Long id) {
        var playlist = service.getById(id);
        if (playlist == null) {
            return ResponseEntity.notFound().build();
        }
        return new ResponseEntity<>(playlist, HttpStatus.OK);
    }

    @PostMapping
    public ResponseEntity<Playlist> postPlaylist(@RequestBody Playlist playlist) {
        if (playlist.getId() != 0) {
            return ResponseEntity.badRequest().build();
        }
        var salvo = service.save(playlist);
        return new ResponseEntity<>(salvo, HttpStatus.CREATED);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Playlist> putPlaylist(@PathVariable Long id, @RequestBody Playlist playlist) {
        var playlistExistente = service.getById(id);
        if (playlistExistente == null) {
            return ResponseEntity.notFound().build();
        }
        playlist.setId(id);
        var salvo = service.save(playlist);
        return new ResponseEntity<>(salvo, HttpStatus.OK);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deletePlaylist(@PathVariable Long id) {
        var playlistExistente = service.getById(id);
        if (playlistExistente == null) {
            return ResponseEntity.notFound().build();
        }
        service.delete(id);
        return ResponseEntity.noContent().build();
    }
}
