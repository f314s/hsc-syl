/**
 * Static structured data for the app.
 *
 * Kept in its own module so `app/layout.tsx` stays readable. Only the facts
 * the app can stand behind are listed: no URLs (there is no domain), no
 * author/organisation, no rating. `offers` with price 0 marks the app free
 * to use.
 */
export const webAppJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'HSC Syllabus Navigator',
  applicationCategory: 'EducationalApplication',
  operatingSystem: 'Any',
  offers: {
    '@type': 'Offer',
    price: '0',
    priceCurrency: 'USD',
  },
} as const;
