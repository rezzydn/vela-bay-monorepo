export const site = {
  id: 'vela-bay-arthur',
  name: 'Vela Bay Arthur',
  url: 'https://vela-bay-arthur.vercel.app',
  logo: {
    mark: 'VR',
    wordmark: 'Vela Bay Arthur',
  },
  contact: {
    phone: '+1 (000) 000-0000',
    phoneHref: 'tel:+10000000000',
    email: 'sales@velabayarthur.com',
    formspreeId: 'your-id',
  },
  colors: {
    bg: '#eef3ee',
    ink: '#1a2a1e',
    muted: '#4c664f',
    accent: '#3d7d52',
    accentDeep: '#285837',
    line: 'rgba(26, 42, 30, 0.12)',
    heroAccent: '#8dbf9d',
  },
  fonts: {
    display: '"Libre Baskerville", "Cormorant Garamond", Georgia, serif',
    sans: '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    googleHref:
      'https://fonts.googleapis.com/css2?family=Libre+Baskerville:wght@400;700&family=Inter:wght@300;400;500;600&display=swap',
  },
};

export type Site = typeof site;
