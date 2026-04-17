export const site = {
  id: 'vela-bay-patricia',
  name: 'Vela Bay Patricia',
  url: 'https://vela-bay-patricia.vercel.app',
  logo: {
    mark: 'VP',
    wordmark: 'Vela Bay Patricia',
  },
  contact: {
    phone: '+1 (000) 000-0000',
    phoneHref: 'tel:+10000000000',
    email: 'sales@velabaypatricia.com',
    formspreeId: 'your-id',
  },
  colors: {
    bg: '#fbf4f0',
    ink: '#2d1b1b',
    muted: '#7d5960',
    accent: '#c77e8a',
    accentDeep: '#a35e6a',
    line: 'rgba(45, 27, 27, 0.12)',
    heroAccent: '#e9b8c0',
  },
  fonts: {
    display: '"Cormorant Garamond", "Playfair Display", Georgia, serif',
    sans: '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    googleHref:
      'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;500&family=Inter:wght@300;400;500;600&display=swap',
  },
};

export type Site = typeof site;
