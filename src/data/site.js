// Informações gerais do site, usadas no cabeçalho, no rodapé e na Home.
// Para adicionar um item ao menu, basta incluir uma linha em "nav".
// Só adicione links para páginas que já existem.
import { withBase } from '../utils/url.js';
import { artistList } from './artists.js';

export const site = {
  name: 'Vozes e Identidade',
  tagline: 'Expressões do multiculturalismo na região',
  institution: 'UNEX',

  // Caminho relativo à pasta public (a logo já está no projeto).
  logoPath: 'identidade/logo.png',
  // Testes visuais independentes: false restaura a versão sem logo da seção.
  showProjectLogo: false,
  showFooterLogo: true,

  // E-mail demonstrativo: só habilite o link após criar e confirmar a conta real.
  contactEmail: import.meta.env.PUBLIC_CONTACT_EMAIL || 'contato@vozes-identidade.example',
  contactEnabled: Boolean(import.meta.env.PUBLIC_CONTACT_EMAIL),

  // ENDEREÇO PÚBLICO DO SITE (usado na seção "Compartilhe o projeto").
  // Preencha SOMENTE quando o site estiver publicado no GitHub Pages, com o endereço completo,
  // por exemplo: 'https://usuario.github.io/nome-do-repositorio/'
  // Enquanto estiver vazio, o compartilhamento aparece como "ainda não disponível".
  publicUrl: import.meta.env.PUBLIC_SITE_URL || '',

  // Mensagem enviada pelo WhatsApp (o endereço é acrescentado ao final)
  shareMessage:
    'Conheça o Vozes e Identidade, projeto de extensão da UNEX que dá visibilidade a artistas de Itabuna e Ilhéus:',

  nav: [
    {
      label: 'Artistas',
      href: withBase('#artistas'),
      // Menu suspenso: os artistas vêm do artist-content.json
      children: [
        { label: 'Todos os artistas', href: withBase('#artistas'), all: true },
        ...artistList.map((artist) => ({ label: artist.name, href: artist.href })),
      ],
    },
    { label: 'O projeto', href: withBase('#projeto') },
    { label: 'Equipe', href: withBase('#equipe') },
    { label: 'Compartilhe', href: withBase('#compartilhe') },
    { label: 'Privacidade e transparência', href: withBase('#privacidade') },
  ],
};
