import { origin } from '@/lib/pages';

export default function robots() {
  return {
    rules: { userAgent: '*', allow: '/', disallow: ['/api/', '/private/'] },
    sitemap: origin + '/sitemap.xml',
  };
}
