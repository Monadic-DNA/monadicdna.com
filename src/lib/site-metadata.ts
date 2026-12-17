import type { Metadata } from 'next';
import { origin, pages, shareSlug, type PagePath } from './pages';

export function metadataFor(path: PagePath): Metadata {
  const { title: heading, description, archived } = pages[path];
  const title = path === '/' ? heading : heading + ' | Monadic DNA';
  const url = origin + path;
  const imageOrigin =
    process.env.NODE_ENV === 'development' ? `http://localhost:${process.env.PORT || 3000}` : origin;
  const image = imageOrigin + '/social/' + shareSlug(path);

  return {
    metadataBase: new URL(origin),
    title,
    description,
    authors: [{ name: 'Recherché Inc', url: 'https://recherche.tech/' }],
    creator: 'Recherché Inc',
    publisher: 'Recherché Inc',
    openGraph: {
      type: 'website',
      locale: 'en_US',
      url,
      title,
      description,
      siteName: 'Monadic DNA',
      images: [
        {
          url: image,
          type: 'image/png',
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [image],
      creator: '@monadicdna',
      site: '@monadicdna',
    },
    icons: {
      icon: [
        {
          url: '/favicon.ico',
          media: '(prefers-color-scheme: light)',
        },
        {
          url: '/favicon-dark.ico',
          media: '(prefers-color-scheme: dark)',
        },
        {
          url: '/favicon-96x96.png',
          media: '(prefers-color-scheme: light)',
          sizes: '96x96',
          type: 'image/png',
        },
        {
          url: '/favicon-96x96-dark.png',
          media: '(prefers-color-scheme: dark)',
          sizes: '96x96',
          type: 'image/png',
        },
      ],
    },
    verification: {
      google: 'wBCKypAAtTIQVriud5mF0WdXmLr-vbduTBYX0ZW9bVI',
    },
    alternates: {
      canonical: url,
    },
    robots: {
      index: !archived,
      follow: true,
      googleBot: {
        index: !archived,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
  };
}
