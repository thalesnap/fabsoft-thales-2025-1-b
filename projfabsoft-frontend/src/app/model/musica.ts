import { Artista } from './artista';
import { Genero } from './genero';

export class Musica {
  id: number = 0;
  nome: string = '';
  album: string = '';
  urlArquivo: string | null = null;
  artista: Artista | null = null;
  genero: Genero | null = null;
}
