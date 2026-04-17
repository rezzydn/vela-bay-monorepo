export const site = {
  id: 'vela-bay-charlotte',
  name: 'Vela Bay Charlotte',
  url: 'https://vela-bay-charlotte.vercel.app',
  logo: {
    mark: 'VC',
    wordmark: 'Vela Bay Charlotte',
  },
  contact: {
    phone: '+1 (000) 000-0000',
    phoneHref: 'tel:+10000000000',
    email: 'sales@velabaycharlotte.com',
    formspreeId: 'your-id',
  },
  colors: {
    bg: '#fcf1eb',
    ink: '#2b1d16',
    muted: '#7a5b4a',
    accent: '#d88560',
    accentDeep: '#ad5f3e',
    line: 'rgba(43, 29, 22, 0.12)',
    heroAccent: '#f2bfa5',
  },
  fonts: {
    display: '"Cormorant Garamond", "Playfair Display", Georgia, serif',
    sans: '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    googleHref:
      'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;500&family=Inter:wght@300;400;500;600&display=swap',
  },
};

export type Site = typeof site;
