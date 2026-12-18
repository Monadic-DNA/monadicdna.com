import { iosBeta, androidApp, socialLinks, webApp } from '@/lib/app-links';
import { origin, pages } from '@/lib/pages';

const publisher = origin + '/#publisher';

function JsonLd({ data }: { data: object }) {
  const json = JSON.stringify({ '@context': 'https://schema.org', ...data });
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: json.replace(/</g, '\\u003c') }}
    />
  );
}

export default function StructuredData() {
  return (
    <JsonLd
      data={{
        '@graph': [
          {
            '@type': 'Organization',
            '@id': publisher,
            name: 'Monadic DNA',
            legalName: 'Recherché Inc',
            url: origin,
            logo: origin + '/images/MonadicDNA-icon-sparkle-light.svg',
            sameAs: [socialLinks.X, socialLinks.Bluesky, 'https://github.com/Monadic-DNA'],
          },
          {
            '@type': 'WebSite',
            '@id': origin + '/#website',
            name: 'Monadic DNA',
            url: origin,
            publisher: { '@id': publisher },
            inLanguage: 'en',
          },
        ],
      }}
    />
  );
}

export function SoftwareData() {
  return (
    <JsonLd
      data={{
        '@type': 'SoftwareApplication',
        '@id': origin + '/#app',
        name: 'Monadic DNA',
        description: pages['/'].description,
        applicationCategory: 'EducationalApplication',
        operatingSystem: ['Android', 'iOS (TestFlight beta)', 'Web'],
        url: webApp,
        installUrl: [androidApp, iosBeta],
        publisher: { '@id': publisher },
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
          description: 'Free access with optional Premium features.',
        },
      }}
    />
  );
}
