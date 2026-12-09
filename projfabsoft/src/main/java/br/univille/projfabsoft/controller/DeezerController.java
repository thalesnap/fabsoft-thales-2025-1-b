package br.univille.projfabsoft.controller;

import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.http.client.SimpleClientHttpRequestFactory;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.client.RestClientException;
import org.springframework.web.client.RestTemplate;

// O navegador não deixa o Angular chamar a Deezer direto (CORS),
// então o frontend chama aqui e o backend repassa a resposta.
@RestController
@RequestMapping("/api/v1/deezer")
public class DeezerController {

    private final RestTemplate restTemplate;

    public DeezerController() {
        var factory = new SimpleClientHttpRequestFactory();
        factory.setConnectTimeout(5000);
        factory.setReadTimeout(5000);
        restTemplate = new RestTemplate(factory);
    }

    // músicas mais tocadas, genero 0 é o geral
    @GetMapping("/top")
    public ResponseEntity<String> getTop(@RequestParam(defaultValue = "0") long genero) {
        return buscar("https://api.deezer.com/chart/{genero}/tracks?limit=50", genero);
    }

    @GetMapping("/busca")
    public ResponseEntity<String> buscarMusicas(@RequestParam String q) {
        return buscar("https://api.deezer.com/search?q={q}&limit=50", q);
    }

    @GetMapping("/generos")
    public ResponseEntity<String> getGeneros() {
        return buscar("https://api.deezer.com/genre");
    }

    // sem texto traz as playlists mais ouvidas
    @GetMapping("/playlists")
    public ResponseEntity<String> getPlaylists(@RequestParam(required = false) String q) {
        if (q == null || q.isBlank()) {
            return buscar("https://api.deezer.com/chart/0/playlists?limit=24");
        }
        return buscar("https://api.deezer.com/search/playlist?q={q}&limit=24", q);
    }

    @GetMapping("/playlists/{id}")
    public ResponseEntity<String> getMusicasDaPlaylist(@PathVariable Long id) {
        return buscar("https://api.deezer.com/playlist/{id}/tracks?limit=100", id);
    }

    // o link da prévia vence depois de um tempo, aqui vem um novo
    @GetMapping("/faixas/{id}")
    public ResponseEntity<String> getFaixa(@PathVariable Long id) {
        return buscar("https://api.deezer.com/track/{id}", id);
    }

    private ResponseEntity<String> buscar(String url, Object... variaveis) {
        try {
            var json = restTemplate.getForObject(url, String.class, variaveis);
            return ResponseEntity.ok().contentType(MediaType.APPLICATION_JSON).body(json);
        } catch (RestClientException e) {
            return ResponseEntity.status(HttpStatus.BAD_GATEWAY).build();
        }
    }
}
