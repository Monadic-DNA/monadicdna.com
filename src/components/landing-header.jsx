import Link from 'next/link';
import { blog } from '@/lib/app-links';
import GoogleAnalytics from '@/components/GoogleAnalytics';
import StructuredData from '@/components/StructuredData';

export default function LandingHeader() {
  return (
    <>
      <GoogleAnalytics />
      <StructuredData />
      <link
        href="https://fonts.googleapis.com/css2?family=Outfit:wght@600;700&amp;family=Geist:wght@400;500;600&amp;family=Geist+Mono:wght@400;500&amp;display=swap"
        rel="stylesheet"
      />
      <link
        href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=block"
        rel="stylesheet"
      />
      <header className="sticky top-0 z-40 bg-light-surface-bright border-b border-light-outline-variant">
        <div className="max-w-6xl mx-auto px-page-margin max-[380px]:px-3 h-16 flex items-center justify-between gap-2 md:gap-gutter-lg">
          <Link
            href="/"
            className="inline-flex items-center gap-gutter-sm text-light-on-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary rounded-[4px]"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
              className="shrink-0 text-light-primary"
            >
              <path
                d="M12 2L14.8 9.2L22 12L14.8 14.8L12 22L9.2 14.8L2 12L9.2 9.2L12 2Z"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinejoin="round"
              ></path>
              <circle cx="12" cy="12" r="2.25" fill="currentColor"></circle>
            </svg>
            <span className="font-headline text-title-lg text-light-on-surface max-[380px]:text-base whitespace-nowrap">
              Monadic DNA
            </span>
          </Link>

          <nav
            aria-label="Primary navigation"
            className="flex items-center gap-gutter-md md:gap-gutter-xl max-[410px]:gap-2"
          >
            <Link
              href="/#explorer"
              className="font-label text-label-sm md:text-label-lg text-light-on-surface-variant hover:text-light-on-surface transition-colors duration-state-change ease-state-change"
            >
              Tour
            </Link>
            <Link
              href="/#capabilities"
              className="hidden md:inline font-label text-label-sm md:text-label-lg text-light-on-surface-variant hover:text-light-on-surface transition-colors duration-state-change ease-state-change"
            >
              Features
            </Link>
            <Link
              href="/privacy"
              className="font-label text-label-sm md:text-label-lg text-light-on-surface-variant hover:text-light-on-surface transition-colors duration-state-change ease-state-change"
            >
              Privacy
            </Link>
            <Link
              href="/faq"
              className="font-label text-label-sm md:text-label-lg text-light-on-surface-variant hover:text-light-on-surface transition-colors duration-state-change ease-state-change"
            >
              FAQ
            </Link>
            <a
              href={blog}
              target="_blank"
              rel="noopener noreferrer"
              className="font-label text-label-sm md:text-label-lg text-light-on-surface-variant hover:text-light-on-surface transition-colors duration-state-change ease-state-change"
            >
              Blog
            </a>
          </nav>
        </div>
      </header>
    </>
  );
}
