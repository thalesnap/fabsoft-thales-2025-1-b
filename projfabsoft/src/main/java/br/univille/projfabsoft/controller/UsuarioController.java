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

import br.univille.projfabsoft.entity.Usuario;
import br.univille.projfabsoft.service.UsuarioService;

@RestController
@RequestMapping("/api/v1/usuarios")
public class UsuarioController {

    @Autowired
    private UsuarioService service;

    @Autowired
    private PasswordEncoder encoder;

    @GetMapping
    public ResponseEntity<List<Usuario>> getUsuarios() {
        var listaUsuarios = service.getAll();
        return new ResponseEntity<>(listaUsuarios, HttpStatus.OK);
    }

    @GetMapping("/{id}")
    public ResponseEntity<Usuario> getUsuarioId(@PathVariable Long id) {
        var usuario = service.getById(id);
        if (usuario == null) {
            return ResponseEntity.notFound().build();
        }
        return new ResponseEntity<>(usuario, HttpStatus.OK);
    }

    @PostMapping
    public ResponseEntity<Usuario> postUsuario(@RequestBody Usuario usuario) {
        if (usuario.getId() != 0 || estaVazio(usuario.getNome())
                || estaVazio(usuario.getEmail()) || estaVazio(usuario.getSenha())) {
            return ResponseEntity.badRequest().build();
        }
        if (emailEmUso(usuario)) {
            return ResponseEntity.status(HttpStatus.CONFLICT).build();
        }
        usuario.setSenha(encoder.encode(usuario.getSenha()));
        var salvo = service.save(usuario);
        return new ResponseEntity<>(salvo, HttpStatus.CREATED);
    }

    @PostMapping("/login")
    public ResponseEntity<Usuario> login(@RequestBody Usuario dados) {
        if (estaVazio(dados.getEmail()) || estaVazio(dados.getSenha())) {
            return ResponseEntity.badRequest().build();
        }
        var usuario = service.getByEmail(dados.getEmail());
        if (usuario == null || !encoder.matches(dados.getSenha(), usuario.getSenha())) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
        }
        return new ResponseEntity<>(usuario, HttpStatus.OK);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Usuario> putUsuario(@PathVariable Long id, @RequestBody Usuario usuario) {
        var usuarioExistente = service.getById(id);
        if (usuarioExistente == null) {
            return ResponseEntity.notFound().build();
        }
        if (estaVazio(usuario.getNome()) || estaVazio(usuario.getEmail())) {
            return ResponseEntity.badRequest().build();
        }
        usuario.setId(id);
        if (emailEmUso(usuario)) {
            return ResponseEntity.status(HttpStatus.CONFLICT).build();
        }
        // sem senha no corpo, mantém a que já estava salva
        if (estaVazio(usuario.getSenha())) {
            usuario.setSenha(usuarioExistente.getSenha());
        } else {
            usuario.setSenha(encoder.encode(usuario.getSenha()));
        }
        var salvo = service.save(usuario);
        return new ResponseEntity<>(salvo, HttpStatus.OK);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteUsuario(@PathVariable Long id) {
        var usuarioExistente = service.getById(id);
        if (usuarioExistente == null) {
            return ResponseEntity.notFound().build();
        }
        service.delete(id);
        return ResponseEntity.noContent().build();
    }

    private boolean emailEmUso(Usuario usuario) {
        var existente = service.getByEmail(usuario.getEmail());
        return existente != null && existente.getId() != usuario.getId();
    }

    private boolean estaVazio(String texto) {
        return texto == null || texto.isBlank();
    }
}
