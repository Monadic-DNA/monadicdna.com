'use client';

import Image from 'next/image';
import { useState } from 'react';

// Short excerpts from the public sample’s My DNA Story.
const chapters = [
  {
    title: 'My mornings',
    scene: 'moon',
    text: 'On a day with nowhere to be, when do you naturally wake up? Researchers call a preference for the early hours “morningness.”',
    finding: 'In this sample, one DNA variant was linked to a stronger preference for mornings.',
    pmid: '30804565',
  },
  {
    title: 'In the mirror',
    scene: 'mirror',
    text: 'Think of a childhood photo. Were there a few freckles across your nose, a whole constellation, or none at all?',
    finding: 'Researchers linked one variant in this sample to a lower freckling score.',
    pmid: '20585627',
  },
  {
    title: 'My senses',
    scene: 'garden',
    text: 'Two people can taste the same bitterness in a grapefruit. One goes back for another slice. The other leaves it on the plate.',
    finding:
      'In this study, people with a variant found in the sample tended to like grapefruit more.',
    pmid: '35585065',
  },
];

export default function StoryPreview() {
  const [page, setPage] = useState(0);
  const chapter = chapters[page - 1];

  return (
    <section
      aria-label="My DNA Story"
      className="bg-[#fff4e8] text-[#28193d] border-b border-light-outline-variant"
    >
      <div className="max-w-6xl mx-auto px-page-margin py-section-md md:py-section-lg grid md:grid-cols-2 items-center gap-gutter-lg md:gap-gutter-xl">
        <Image
          src={`/images/landing/story-${chapter?.scene ?? 'library'}.svg`}
          width={400}
          height={240}
          alt=""
          className="w-full max-w-[300px] md:max-w-[460px] mx-auto"
        />
        <div>
          <div aria-live="polite" aria-atomic="true" className="flex flex-col gap-gutter-sm">
            <span className="font-landing-mono text-label-sm text-landing-accent">
              {chapter ? `SAMPLE STORY · ${page} OF ${chapters.length}` : 'MY DNA STORY'}
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg">
              {chapter?.title ?? 'Your DNA has a story.'}
            </h2>
            <p className="font-body text-body-lg text-pretty">
              {chapter?.text ??
                'Imagine a book about you, from the hour you like to wake up to the flavors you love at breakfast. We turn your results into illustrated chapters you can read in any order.'}
            </p>
            {chapter && (
              <p className="text-body-md">
                {chapter.finding}{' '}
                <a
                  className="text-landing-accent underline underline-offset-4"
                  href={`https://pubmed.ncbi.nlm.nih.gov/${chapter.pmid}/`}
                >
                  View on PubMed
                </a>
              </p>
            )}
          </div>
          <div className="flex items-center gap-5 mt-6">
            <button
              type="button"
              className="rounded-full bg-[#28193d] px-6 py-3 font-title text-white hover:bg-landing-accent"
              onClick={() => setPage((page + 1) % (chapters.length + 1))}
            >
              {!chapter
                ? 'Preview a sample story'
                : page === chapters.length
                  ? 'Back to cover'
                  : 'Next chapter'}
            </button>
            {chapter && (
              <button
                type="button"
                className="py-3 font-title underline underline-offset-4"
                onClick={() => setPage(page - 1)}
              >
                Previous
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
