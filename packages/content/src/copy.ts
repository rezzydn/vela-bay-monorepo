export const copy = {
  hero: {
    eyebrow: 'A Limited Bayfront Collection',
    titleLead: 'Where the',
    titleEm: 'tide',
    titleTrail: 'meets architecture.',
    lede:
      'Twenty-four residences poised on the western edge of the bay — a quiet new chapter in waterfront living.',
    ctaPrimary: 'Discover the Residence',
    ctaSecondary: 'Register Interest',
  },
  residence: {
    eyebrow: 'The Residence',
    heading: 'A new waterfront landmark, drawn quietly from the coastline.',
    body1:
      '{siteName} is an intimate composition of twenty-four residences set along a sheltered stretch of the western bay. The architecture answers to the water — low, horizontal, and weathered in tones of stone, oak, and patinated bronze.',
    body2:
      'Designed in collaboration with award-winning studio Marin & Co., each home has been laid out to follow the path of the morning light and frame the open horizon beyond.',
  },
  features: {
    eyebrow: 'Features',
    heading: 'Considered, materially honest, quietly indulgent.',
  },
  gallery: {
    eyebrow: 'Gallery',
    heading: 'Light, water, stone.',
  },
  location: {
    eyebrow: 'Location',
    heading: 'A protected curve of the western bay.',
    lede:
      'Set on a quiet headland minutes from the old harbour, {siteName} looks west across open water toward the islands beyond.',
  },
  enquire: {
    eyebrow: 'Enquire',
    heading: 'Register your interest.',
    body:
      'A limited release of residences is now open to private enquiry. Please share your details below and a member of our sales team will be in touch with the full brochure and pricing.',
    directLine: 'Or speak with us directly:',
    submit: 'Submit Enquiry',
    fields: {
      name: 'Full name',
      email: 'Email',
      phone: 'Phone (optional)',
      message: 'Message',
    },
  },
  footer: {
    legal:
      '© {year} {siteName}. All renderings indicative. Computer-generated images shown for marketing purposes and do not form part of any contract.',
  },
};

export function interpolate(
  template: string,
  vars: Record<string, string | number>
): string {
  return template.replace(/\{(\w+)\}/g, (_, k) =>
    vars[k] == null ? '' : String(vars[k])
  );
}
