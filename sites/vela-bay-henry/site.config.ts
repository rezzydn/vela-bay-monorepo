export const site = {
  id: 'vela-bay-henry',
  name: 'Vela Bay Henry',
  url: 'https://vela-bay-henry.vercel.app',
  logo: {
    mark: 'VH',
    wordmark: 'Vela Bay Henry',
  },
  contact: {
    phone: '+1 (000) 000-0000',
    phoneHref: 'tel:+10000000000',
    email: 'sales@velabayhenry.com',
    formspreeId: 'your-id',
  },
  colors: {
    bg: '#f7f1ed',
    ink: '#26181a',
    muted: '#73565a',
    accent: '#8c3a42',
    accentDeep: '#6a2a33',
    line: 'rgba(38, 24, 26, 0.12)',
    heroAccent: '#c98992',
  },
  fonts: {
    display: '"Cormorant Garamond", "Playfair Display", Georgia, serif',
    sans: '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    googleHref:
      'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;500&family=Inter:wght@300;400;500;600&display=swap',
  },
};

export type Site = typeof site;
