export interface SocialCard {
  src: string;
  alt: string;
}

export const socialCardSize = { width: 1200, height: 630 };

export const siteSocialCard: SocialCard = {
  src: '/social/emanuele-bartolesi.jpg',
  alt: 'Emanuele Bartolesi — Software, AI & developer tools. A retro robot with a teal visor hovers beside the title.',
};

export const igniteSocialCard: SocialCard = {
  src: '/social/ignite-2026.jpg',
  alt: 'Microsoft Ignite 2026 — Session library. Copper and teal ribbons wrap around a glowing amber core.',
};

export const buildSocialCard: SocialCard = {
  src: '/social/build-2026.png',
  alt: 'Microsoft Build 2026 — Session library. Explore sessions, notes, recordings and screenshots.',
};

export const dotnetConfSocialCard: SocialCard = {
  src: '/social/dotnet-conf-2026.jpg',
  alt: '.NET Conf 2026 — Session notes. Interlocking violet ribbons form a sculptural loop.',
};
