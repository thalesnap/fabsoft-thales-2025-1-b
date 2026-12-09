import { Artista } from './artista';

export class Musica {
  id: number = 0;
  nome: string = '';
  album: string = '';
  capa: string = '';
  duracao: number = 0;
  urlArquivo: string | null = null;
  artista: Artista | null = null;
}
