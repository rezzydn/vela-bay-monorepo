export const site = {
  id: 'vela-bay-one',
  name: 'Vela Bay One',
  url: 'https://vela-bay-one.vercel.app',
  logo: {
    mark: 'VB',
    wordmark: 'Vela Bay One',
  },
  contact: {
    phone: '+1 (000) 000-0000',
    phoneHref: 'tel:+10000000000',
    email: 'sales@velabayone.com',
    formspreeId: 'your-id',
  },
  colors: {
    bg: '#faf7f2',
    ink: '#0f1d2a',
    muted: '#5b6772',
    accent: '#b08a4a',
    accentDeep: '#8a6a36',
    line: 'rgba(15, 29, 42, 0.12)',
    heroAccent: '#d8b97a',
  },
  fonts: {
    display: '"Cormorant Garamond", "Playfair Display", Georgia, serif',
    sans: '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    googleHref:
      'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;500&family=Inter:wght@300;400;500;600&display=swap',
  },
};

export type Site = typeof site;
