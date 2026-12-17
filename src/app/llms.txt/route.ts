import { indexedPaths, origin, pages } from '@/lib/pages';

export const dynamic = 'force-static';

export function GET() {
  const links = indexedPaths.map((path) => {
    const { title, description } = pages[path];
    return `- [${title}](${origin}${path}): ${description}`;
  });
  return new Response(
    [
      '# Monadic DNA',
      '',
      '> Monadic DNA matches raw DNA files with published genetic research on the user’s device. Optional AI features have separate data flows described on the privacy page.',
      '',
      '## Official pages',
      ...links,
      '',
      '## Further reading',
      '- [App source code](https://github.com/Monadic-DNA/Explorer)',
      '- [Official blog](https://blog.monadicdna.com/)',
      '',
    ].join('\n')
  );
}
