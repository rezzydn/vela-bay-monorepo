export const site = {
  id: 'vela-bay-alice',
  name: 'Vela Bay Alice',
  url: 'https://vela-bay-alice.vercel.app',
  logo: {
    mark: 'VA',
    wordmark: 'Vela Bay Alice',
  },
  contact: {
    phone: '+1 (000) 000-0000',
    phoneHref: 'tel:+10000000000',
    email: 'sales@velabayalice.com',
    formspreeId: 'your-id',
  },
  colors: {
    bg: '#f6f4fa',
    ink: '#241f33',
    muted: '#615b74',
    accent: '#9787b7',
    accentDeep: '#6f5f94',
    line: 'rgba(36, 31, 51, 0.12)',
    heroAccent: '#cfc0e3',
  },
  fonts: {
    display: '"EB Garamond", "Cormorant Garamond", Georgia, serif',
    sans: '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    googleHref:
      'https://fonts.googleapis.com/css2?family=EB+Garamond:wght@400;500;600&family=Inter:wght@300;400;500;600&display=swap',
  },
};

export type Site = typeof site;
