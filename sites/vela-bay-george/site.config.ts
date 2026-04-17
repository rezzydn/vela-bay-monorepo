export const site = {
  id: 'vela-bay-george',
  name: 'Vela Bay George',
  url: 'https://vela-bay-george.vercel.app',
  logo: {
    mark: 'VG',
    wordmark: 'Vela Bay George',
  },
  contact: {
    phone: '+1 (000) 000-0000',
    phoneHref: 'tel:+10000000000',
    email: 'sales@velabaygeorge.com',
    formspreeId: 'your-id',
  },
  colors: {
    bg: '#f5f4eb',
    ink: '#2a2e1f',
    muted: '#676a55',
    accent: '#8e9a5e',
    accentDeep: '#6b7445',
    line: 'rgba(42, 46, 31, 0.12)',
    heroAccent: '#bcc38f',
  },
  fonts: {
    display: '"Playfair Display", "Cormorant Garamond", Georgia, serif',
    sans: '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    googleHref:
      'https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600&family=Inter:wght@300;400;500;600&display=swap',
  },
};

export type Site = typeof site;
