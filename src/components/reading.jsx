import Link from 'next/link';
import Image from 'next/image';
import { pages } from '@/lib/pages';
import { iosBeta, androidApp, sampleDNA, webApp } from '@/lib/app-links';

export function ReadingLinks({ paths }) {
  return (
    <nav aria-label="Further reading" className="max-w-6xl mx-auto px-page-margin py-10">
      <h2 className="font-headline font-bold text-2xl mb-5">Learn more about Monadic DNA</h2>
      <ul className="grid md:grid-cols-2 gap-x-12">
        {paths.map((path) => (
          <li key={path} className="border-t border-light-outline-variant">
            <Link
              href={path}
              className="flex justify-between items-center gap-3 py-4 text-landing-accent hover:underline"
            >
              {pages[path].title}
              <span aria-hidden="true">→</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default function Reading({ path, intro, children, related }) {
  const { title, art } = pages[path];
  return (
    <main className="font-body text-light-on-surface bg-white">
      <article>
        <header className="bg-[#fff8ef] border-b border-light-outline-variant">
          <div className="max-w-6xl mx-auto px-page-margin py-10 md:py-16 grid md:grid-cols-[3fr_2fr] items-center gap-6">
            <div>
              <h1 className="font-headline font-bold text-4xl md:text-5xl tracking-tight text-balance">
                {title}
              </h1>
              <p className="mt-5 text-lg leading-relaxed text-light-on-surface-variant">{intro}</p>
            </div>
            <Image
              className="mx-auto w-60 md:w-full"
              width={400}
              height={240}
              priority
              alt=""
              src={`/images/landing/story-${art}.svg`}
            />
          </div>
        </header>
        <div className="mx-auto max-w-3xl px-page-margin py-12 text-lg leading-relaxed [&_h2]:scroll-mt-24 [&_h2]:font-headline [&_h2]:font-bold [&_h2]:text-2xl [&_h2]:mb-3 [&_p+h2]:mt-10 [&_p+p]:mt-4 [&_a]:text-landing-accent [&_a]:underline [&_a]:underline-offset-4">
          {children}
        </div>
      </article>
      <div className="bg-[#28193d] text-white py-8 px-page-margin flex justify-center items-center gap-6 flex-wrap">
        <a
          href={sampleDNA}
          className="rounded-lg bg-[#ffe4ab] text-[#28193d] px-5 py-3 font-semibold hover:underline"
        >
          Try sample DNA
        </a>
        <a className="underline underline-offset-4" href={webApp}>
          Open the web app
        </a>
        <a className="underline underline-offset-4" href={androidApp}>
          Get it on Google Play
        </a>
        <a className="underline underline-offset-4" href={iosBeta}>
          Join the iOS Beta
        </a>
      </div>
      <ReadingLinks paths={related} />
    </main>
  );
}
