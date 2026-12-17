import { indexedPaths, origin } from '@/lib/pages';

export default function sitemap() {
  return indexedPaths.map(path => ({ url: origin + path }));
}
