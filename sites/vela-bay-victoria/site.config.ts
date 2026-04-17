export const site = {
  id: 'vela-bay-victoria',
  name: 'Vela Bay Victoria',
  url: 'https://vela-bay-victoria.vercel.app',
  logo: {
    mark: 'VV',
    wordmark: 'Vela Bay Victoria',
  },
  contact: {
    phone: '+1 (000) 000-0000',
    phoneHref: 'tel:+10000000000',
    email: 'sales@velabayvictoria.com',
    formspreeId: 'your-id',
  },
  colors: {
    bg: '#eff6f5',
    ink: '#0c2826',
    muted: '#466b67',
    accent: '#2e8583',
    accentDeep: '#1f6664',
    line: 'rgba(12, 40, 38, 0.12)',
    heroAccent: '#86c6c3',
  },
  fonts: {
    display: '"Libre Baskerville", "Cormorant Garamond", Georgia, serif',
    sans: '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    googleHref:
      'https://fonts.googleapis.com/css2?family=Libre+Baskerville:wght@400;700&family=Inter:wght@300;400;500;600&display=swap',
  },
};

export type Site = typeof site;
