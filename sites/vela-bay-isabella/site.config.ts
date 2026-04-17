export const site = {
  id: 'vela-bay-isabella',
  name: 'Vela Bay Isabella',
  url: 'https://vela-bay-isabella.vercel.app',
  logo: {
    mark: 'VI',
    wordmark: 'Vela Bay Isabella',
  },
  contact: {
    phone: '+1 (000) 000-0000',
    phoneHref: 'tel:+10000000000',
    email: 'sales@velabayisabella.com',
    formspreeId: 'your-id',
  },
  colors: {
    bg: '#f7efe8',
    ink: '#2a1d17',
    muted: '#7a5a49',
    accent: '#bc6b43',
    accentDeep: '#924d2d',
    line: 'rgba(42, 29, 23, 0.12)',
    heroAccent: '#e3a785',
  },
  fonts: {
    display: '"EB Garamond", "Cormorant Garamond", Georgia, serif',
    sans: '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    googleHref:
      'https://fonts.googleapis.com/css2?family=EB+Garamond:wght@400;500;600&family=Inter:wght@300;400;500;600&display=swap',
  },
};

export type Site = typeof site;
