export const site = {
  id: 'vela-bay-edward',
  name: 'Vela Bay Edward',
  url: 'https://vela-bay-edward.vercel.app',
  logo: {
    mark: 'VE',
    wordmark: 'Vela Bay Edward',
  },
  contact: {
    phone: '+1 (000) 000-0000',
    phoneHref: 'tel:+10000000000',
    email: 'sales@velabayedward.com',
    formspreeId: 'your-id',
  },
  colors: {
    bg: '#edf0f4',
    ink: '#1a1f2b',
    muted: '#52596a',
    accent: '#5c738f',
    accentDeep: '#3f536d',
    line: 'rgba(26, 31, 43, 0.12)',
    heroAccent: '#a4b4c6',
  },
  fonts: {
    display: '"Playfair Display", "Cormorant Garamond", Georgia, serif',
    sans: '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    googleHref:
      'https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600&family=Inter:wght@300;400;500;600&display=swap',
  },
};

export type Site = typeof site;
