package br.univille.projfabsoft.config;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import br.univille.projfabsoft.entity.Artista;
import br.univille.projfabsoft.entity.Genero;
import br.univille.projfabsoft.entity.Musica;
import br.univille.projfabsoft.entity.Playlist;
import br.univille.projfabsoft.repository.ArtistaRepository;
import br.univille.projfabsoft.repository.GeneroRepository;
import br.univille.projfabsoft.repository.MusicaRepository;
import br.univille.projfabsoft.repository.PlaylistRepository;

// Cadastra o catálogo de músicas na primeira vez que o banco sobe vazio.
@Component
public class CargaInicial implements CommandLineRunner {

    // nome, artista, álbum, gênero, arquivo mp3 (null enquanto não tiver o arquivo)
    // Pra uma música tocar, coloque o mp3 em src/main/resources/static/musicas
    // e troque o null pelo caminho, igual nas que já têm.
    // O YouGotIt.mp3 ficou de fora porque o arquivo não diz quem é o artista.
    private static final String[][] MUSICAS = {
        {"Bohemian Rhapsody", "Queen", "A Night at the Opera", "Rock", null},
        {"Don't Stop Me Now", "Queen", "Jazz", "Rock", null},
        {"Stairway to Heaven", "Led Zeppelin", "Led Zeppelin IV", "Rock", null},
        {"Hotel California", "Eagles", "Hotel California", "Rock", null},
        {"Smells Like Teen Spirit", "Nirvana", "Nevermind", "Rock", null},
        {"Back in Black", "AC/DC", "Back in Black", "Rock", null},
        {"Sweet Child O' Mine", "Guns N' Roses", "Appetite for Destruction", "Rock", null},
        {"Mr. Brightside", "The Killers", "Hot Fuss", "Rock", null},

        {"One", "Metallica", "...And Justice for All", "Metal", "/musicas/Metallica-One.mp3"},
        {"Enter Sandman", "Metallica", "Metallica", "Metal", null},
        {"Master of Puppets", "Metallica", "Master of Puppets", "Metal", null},
        {"Paranoid", "Black Sabbath", "Paranoid", "Metal", null},

        {"Quase Sem Querer", "Legião Urbana", "As Quatro Estações", "Rock Nacional", "/musicas/QuaseSemQuerer.mp3"},
        {"Tempo Perdido", "Legião Urbana", "Dois", "Rock Nacional", null},
        {"Eduardo e Mônica", "Legião Urbana", "Dois", "Rock Nacional", null},
        {"Pais e Filhos", "Legião Urbana", "As Quatro Estações", "Rock Nacional", null},
        {"Exagerado", "Cazuza", "Exagerado", "Rock Nacional", null},
        {"Ideologia", "Cazuza", "Ideologia", "Rock Nacional", null},
        {"Óculos", "Os Paralamas do Sucesso", "O Passo do Lui", "Rock Nacional", null},
        {"Garota Nacional", "Skank", "Siderado", "Rock Nacional", null},

        {"Azul da Cor do Mar", "Tim Maia", "Tim Maia", "MPB", null},
        {"Águas de Março", "Elis Regina", "Elis & Tom", "MPB", null},

        {"Billie Jean", "Michael Jackson", "Thriller", "Pop", null},
        {"Thriller", "Michael Jackson", "Thriller", "Pop", null},
        {"Like a Prayer", "Madonna", "Like a Prayer", "Pop", null},
        {"Dancing Queen", "ABBA", "Arrival", "Pop", null},
        {"Rolling in the Deep", "Adele", "21", "Pop", null},
        {"Blinding Lights", "The Weeknd", "After Hours", "Pop", null},
        {"Shape of You", "Ed Sheeran", "÷ (Divide)", "Pop", null},
        {"bad guy", "Billie Eilish", "When We All Fall Asleep, Where Do We Go?", "Pop", null},

        {"Instant Crush", "Daft Punk", "Random Access Memories", "Eletrônica", "/musicas/DaftPunk-InstantCrush.mp3"},
        {"Get Lucky", "Daft Punk", "Random Access Memories", "Eletrônica", null},
        {"One More Time", "Daft Punk", "Discovery", "Eletrônica", null},
        {"Around the World", "Daft Punk", "Homework", "Eletrônica", null},
        {"Wake Me Up", "Avicii", "True", "Eletrônica", null},
        {"Strobe", "deadmau5", "For Lack of a Better Name", "Eletrônica", null},

        {"Time to Pretend", "MGMT", "Oracular Spectacular", "Indie", "/musicas/TimeToPretend.mp3"},
        {"Kids", "MGMT", "Oracular Spectacular", "Indie", null},
        {"Space Song", "Beach House", "Depression Cherry", "Indie", "/musicas/SpaceSong.mp3"},
        {"Do I Wanna Know?", "Arctic Monkeys", "AM", "Indie", null},
        {"505", "Arctic Monkeys", "Favourite Worst Nightmare", "Indie", null},
        {"Take Me Out", "Franz Ferdinand", "Franz Ferdinand", "Indie", null},

        {"Lose Yourself", "Eminem", "8 Mile (Soundtrack)", "Hip Hop", null},
        {"Juicy", "The Notorious B.I.G.", "Ready to Die", "Hip Hop", null},
        {"Alright", "Kendrick Lamar", "To Pimp a Butterfly", "Hip Hop", null},
        {"Sicko Mode", "Travis Scott", "Astroworld", "Hip Hop", null},

        {"Take Five", "Dave Brubeck Quartet", "Time Out", "Jazz", null},
        {"So What", "Miles Davis", "Kind of Blue", "Jazz", null},
        {"Fly Me to the Moon", "Frank Sinatra", "It Might as Well Be Swing", "Jazz", null},
        {"What a Wonderful World", "Louis Armstrong", "What a Wonderful World", "Jazz", null}
    };

    // nome da playlist e depois o nome das músicas que entram nela
    private static final String[][] PLAYLISTS = {
        {"Clássicos do Rock", "Bohemian Rhapsody", "Stairway to Heaven", "Hotel California",
            "Back in Black", "Sweet Child O' Mine", "Smells Like Teen Spirit"},
        {"Rock Nacional", "Quase Sem Querer", "Tempo Perdido", "Eduardo e Mônica", "Pais e Filhos",
            "Exagerado", "Ideologia", "Óculos", "Garota Nacional"},
        {"Metal Pesado", "One", "Enter Sandman", "Master of Puppets", "Paranoid"},
        {"Para Dançar", "Get Lucky", "One More Time", "Dancing Queen", "Billie Jean",
            "Like a Prayer", "Blinding Lights", "Wake Me Up"},
        {"Indie Essencial", "Time to Pretend", "Kids", "Space Song", "Do I Wanna Know?",
            "505", "Take Me Out"},
        {"Noite de Jazz", "Take Five", "So What", "Fly Me to the Moon",
            "What a Wonderful World", "Águas de Março"}
    };

    @Autowired
    private GeneroRepository generoRepository;

    @Autowired
    private ArtistaRepository artistaRepository;

    @Autowired
    private MusicaRepository musicaRepository;

    @Autowired
    private PlaylistRepository playlistRepository;

    @Override
    public void run(String... args) {
        if (musicaRepository.count() > 0) {
            return;
        }

        Map<String, Genero> generos = new HashMap<>();
        Map<String, Artista> artistas = new HashMap<>();
        Map<String, Musica> musicas = new HashMap<>();

        for (String[] linha : MUSICAS) {
            var genero = generos.computeIfAbsent(linha[3], nome -> {
                var novo = new Genero();
                novo.setNome(nome);
                return generoRepository.save(novo);
            });
            var artista = artistas.computeIfAbsent(linha[1], nome -> {
                var novo = new Artista();
                novo.setNome(nome);
                return artistaRepository.save(novo);
            });

            var musica = new Musica();
            musica.setNome(linha[0]);
            musica.setArtista(artista);
            musica.setAlbum(linha[2]);
            musica.setGenero(genero);
            musica.setUrlArquivo(linha[4]);
            musicas.put(linha[0], musicaRepository.save(musica));
        }

        for (String[] linha : PLAYLISTS) {
            var lista = new ArrayList<Musica>();
            for (int i = 1; i < linha.length; i++) {
                lista.add(musicas.get(linha[i]));
            }
            var playlist = new Playlist();
            playlist.setNome(linha[0]);
            playlist.setMusicas(lista);
            playlistRepository.save(playlist);
        }
    }
}
