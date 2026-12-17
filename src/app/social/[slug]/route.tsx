import { readFile } from 'node:fs/promises';
import { ImageResponse } from 'next/og';
import { pages, paths, shareSlug } from '@/lib/pages';

export const dynamic = 'force-static';
export const dynamicParams = false;

export function generateStaticParams() {
  return paths.map((path) => ({ slug: shareSlug(path) }));
}

export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const path = paths.find((path) => shareSlug(path) === slug);
  if (!path) return new Response(null, { status: 404 });

  const { title, art } = pages[path];
  const svg = await readFile(
    process.cwd() + '/public/images/landing/story-' + art + '.svg',
    'base64'
  );
  return new ImageResponse(
    <div
      style={{
        display: 'flex',
        width: '100%',
        height: '100%',
        alignItems: 'center',
        background: '#fff8ef',
        color: '#28193d',
        padding: 64,
      }}
    >
      <div style={{ display: 'flex', flexDirection: 'column', width: 565 }}>
        <div style={{ display: 'flex', fontSize: 34, color: '#702981', marginBottom: 42 }}>
          Monadic DNA
        </div>
        <div
          style={{
            display: 'flex',
            fontSize: 62,
            fontWeight: 700,
            letterSpacing: -2,
            lineHeight: 1.08,
          }}
        >
          {path === '/' ? 'Explore your DNA privately' : title}
        </div>
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img width="510" height="306" src={'data:image/svg+xml;base64,' + svg} alt="" />
    </div>,
    { width: 1200, height: 630 }
  );
}
