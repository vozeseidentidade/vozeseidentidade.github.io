// Monta endereços respeitando o BASE_URL do Astro.
// Hoje (servidor local) o base é "/". No GitHub Pages será "/nome-do-repositorio".
// Use sempre withBase() para imagens da pasta public e links internos.
//
//   withBase('artistas/billyfat/foto-01.webp')  ->  /artistas/billyfat/foto-01.webp
//   withBase('')                                 ->  /
//   withBase('#artistas')                        ->  /#artistas

const base = import.meta.env.BASE_URL.replace(/\/+$/, '');

export function withBase(path = '') {
  const clean = String(path).replace(/^\/+/, '');
  return `${base}/${clean}`;
}
