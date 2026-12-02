// Lista de artistas usada na Home e nas páginas individuais.
// FONTE DOS CONTEÚDOS: src/data/artist-content.json (textos, links, fotos).
// Este arquivo só acrescenta o que é do design: cor de acento e endereços.
//
// Para alterar um texto, uma foto ou um link, edite o artist-content.json.
// Para mudar a cor de acento de um artista, edite "accents" abaixo.

import content from './artist-content.json';
import { withBase } from '../utils/url.js';

// 'amarelo' | 'vermelho' | 'verde' | 'neutro'
const accents = {
  billyfat: 'amarelo',
  raone: 'vermelho',
  'ind-angel': 'verde',
  'dario-inerente': 'amarelo',
  musahawkinns: 'vermelho',
};

export const artistList = content.map((artist) => ({
  ...artist,
  accent: accents[artist.slug] ?? 'neutro',
  initials: artist.name.slice(0, 2),
  // photoPath = caminho original (relativo à pasta public); photo = endereço pronto para uso
  photoPath: artist.photo,
  photo: artist.photo ? withBase(artist.photo) : null,
  href: withBase(`artistas/${artist.slug}/`),
  status: 'ativo',
}));

// A Home usa a lista completa
export const artists = artistList;
