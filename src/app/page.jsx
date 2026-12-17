import Image from 'next/image';
import GoogleAnalytics from '@/components/GoogleAnalytics';
import StructuredData from '@/components/StructuredData';
import { siteMetadata } from '@/lib/site-metadata';
import ScreenshotCarousel from '@/components/screenshot-carousel';
import StoryPreview from '@/components/story-preview';
import './landing.css';
const testingForm =
  'https://docs.google.com/forms/d/e/1FAIpQLSdHFDpsyU0t6PlaXEkbHX-pwF_y7icuPJeOHyGHMDpe11XigQ/viewform';

export async function generateMetadata() {
  const metadata = await siteMetadata();
  const title = 'Monadic DNA | Explore your DNA privately';
  const description =
    'Explore your traits on your own device without giving us your name, opening an account or uploading your DNA file. Ask private AI about your results.';
  return {
    ...metadata,
    title,
    description,
    openGraph: { ...metadata.openGraph, title, description },
    twitter: { ...metadata.twitter, title, description },
  };
}

function PlatformLinks({ hero = false }) {
  return (
    <>
      <div
        className={`flex flex-col items-center justify-center gap-gutter-sm pt-gutter-xs w-full md:flex-row md:flex-wrap md:gap-gutter-md md:pt-gutter-sm ${hero ? 'lg:justify-start' : ''}`}
      >
        <a
          href="https://play.google.com/store/apps/details?id=com.monadicdna.explorer"
          aria-label="Get it on Google Play"
          className="inline-flex items-center justify-center gap-gutter-sm w-44 h-12 px-3 rounded-[8px] bg-light-primary text-light-on-primary transition-colors duration-state-change ease-state-change hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
        >
          <svg
            width="20"
            height="22"
            viewBox="0 0 24 26"
            fill="none"
            aria-hidden="true"
            className="shrink-0"
          >
            <path
              d="M1.5 1.2C1.18 1.54 1 2.06 1 2.74V23.26C1 23.94 1.18 24.46 1.5 24.8L1.6 24.9L13.1 13.4V13.14V12.88L1.6 1.1L1.5 1.2Z"
              fill="currentColor"
              fillOpacity="0.9"
            ></path>
            <path
              d="M16.92 17.24L13.1 13.4V13.14V12.88L16.93 9.05L17.02 9.1L21.55 11.68C22.84 12.41 22.84 13.62 21.55 14.36L17.02 16.94L16.92 17.24Z"
              fill="currentColor"
              fillOpacity="0.7"
            ></path>
            <path
              d="M17.02 16.94L13.1 13L1.5 24.6C1.93 25.06 2.64 25.12 3.44 24.66L17.02 16.94Z"
              fill="currentColor"
              fillOpacity="0.55"
            ></path>
            <path
              d="M17.02 9.1L3.44 1.38C2.64 0.92 1.93 0.98 1.5 1.44L13.1 13.04L17.02 9.1Z"
              fill="currentColor"
              fillOpacity="0.8"
            ></path>
          </svg>
          <span className="flex flex-col items-start leading-none text-left">
            <span className="font-landing-mono text-label-sm text-dark-on-surface-variant">
              GET IT ON
            </span>
            <span className="font-headline text-title-md text-light-on-primary">Google Play</span>
          </span>
        </a>

        <a
          href="https://explorer.monadicdna.com/"
          aria-label="Open Monadic DNA in your browser"
          className="inline-flex items-center justify-center gap-gutter-sm w-44 h-12 px-3 rounded-[8px] bg-light-primary text-light-on-primary font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
        >
          <span className="material-symbols-outlined !text-title-md shrink-0" aria-hidden="true">
            language
          </span>
          <span className="flex flex-col items-start leading-none text-left">
            <span className="font-landing-mono text-label-sm text-dark-on-surface-variant">
              OPEN IN BROWSER
            </span>
            <span className="font-headline text-title-md text-light-on-primary">Web App</span>
          </span>
        </a>
      </div>
      <div
        className={`flex flex-col items-center gap-2 text-sm text-light-on-surface-variant ${hero ? 'lg:items-start' : ''}`}
      >
        <a
          href="https://explorer.monadicdna.com/dna-chat?sample=1"
          className="font-title text-landing-accent underline underline-offset-4"
        >
          Try with sample DNA
        </a>
        <p>
          Don’t have a DNA file yet?{' '}
          <a href="#dna-testing" className="inline-block text-landing-accent hover:underline">
            Explore private DNA testing →
          </a>
        </p>
      </div>
    </>
  );
}

export default function Home() {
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
      <div className="landing min-h-screen flex flex-col bg-light-surface text-light-on-surface font-body antialiased selection:bg-light-primary selection:text-light-on-primary">
        <header className="sticky top-0 z-40 bg-light-surface-bright border-b border-light-outline-variant">
          <div className="max-w-6xl mx-auto px-page-margin h-16 flex items-center justify-between gap-2 md:gap-gutter-lg">
            <a
              href="#"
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
              <span className="font-headline text-title-lg text-light-on-surface max-[365px]:text-base whitespace-nowrap">
                Monadic DNA
              </span>
            </a>

            <nav
              aria-label="Primary navigation"
              className="flex items-center gap-gutter-md md:gap-gutter-xl max-[365px]:gap-2"
            >
              <a
                href="#explorer"
                className="font-label text-label-sm md:text-label-lg text-light-on-surface-variant hover:text-light-on-surface transition-colors duration-state-change ease-state-change"
              >
                Tour
              </a>
              <a
                href="#capabilities"
                className="hidden md:inline font-label text-label-sm md:text-label-lg text-light-on-surface-variant hover:text-light-on-surface transition-colors duration-state-change ease-state-change"
              >
                Features
              </a>
              <a
                href="#privacy"
                className="font-label text-label-sm md:text-label-lg text-light-on-surface-variant hover:text-light-on-surface transition-colors duration-state-change ease-state-change"
              >
                Privacy
              </a>
              <a
                href="#faq"
                className="font-label text-label-sm md:text-label-lg text-light-on-surface-variant hover:text-light-on-surface transition-colors duration-state-change ease-state-change"
              >
                FAQ
              </a>
            </nav>
          </div>
        </header>

        <main className="flex-1">
          <section className="bg-light-surface-bright text-light-on-surface py-section-sm md:py-section-lg lg:py-16 border-b border-light-outline-variant">
            <div className="max-w-md md:max-w-6xl mx-auto px-page-margin">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg md:gap-gutter-xl items-center">
                <div className="lg:col-span-7 text-center lg:text-left flex flex-col items-center lg:items-start gap-gutter-md md:gap-gutter-lg">
                  <h1 className="font-headline text-display-lg-mobile md:text-display-lg lg:text-[48px] lg:leading-[54px] text-light-on-surface text-balance">
                    Understand Your DNA. Keep It Strictly Yours.
                  </h1>

                  <p className="font-body text-body-md md:text-body-lg text-light-on-surface-variant md:max-w-prose text-pretty">
                    What does your DNA say about your sleep or the foods you love? Explore on your
                    own device without giving us your name or uploading your DNA file.{' '}
                    <a
                      href="#private-ai"
                      className="text-landing-accent underline underline-offset-4"
                    >
                      How private AI protects your questions
                    </a>
                  </p>

                  <PlatformLinks hero />
                </div>

                <div className="pt-gutter-xs md:pt-0 lg:col-span-5 flex justify-center lg:justify-end">
                  <Image
                    width={162}
                    height={215}
                    unoptimized
                    src="/images/landing/blind-computation.svg"
                    alt="Monadic DNA blindfolded mascot illustrating private, blind computation on your DNA"
                    className="w-48 md:w-72 lg:w-[248px] h-auto block"
                  />
                </div>
              </div>
            </div>
          </section>

          <section
            id="explorer"
            className="py-section-md md:py-section-lg lg:pt-14 bg-light-surface border-b border-light-outline-variant"
          >
            <div className="max-w-6xl mx-auto px-page-margin flex flex-col gap-gutter-xl">
              <div className="flex flex-col gap-gutter-sm max-w-2xl mx-auto text-center items-center">
                <span className="font-landing-mono text-label-sm text-light-on-surface-variant">
                  APP TOUR
                </span>
                <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg lg:text-[32px] lg:leading-[38px] text-light-on-surface text-balance">
                  What makes you, you?
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  Open your DNA file and we’ll walk you through five traits. See which ones sound
                  just like you and which ones take you by surprise.
                </p>
              </div>

              <ScreenshotCarousel />
            </div>
          </section>
          <StoryPreview />

          <section
            id="capabilities"
            className="py-section-md md:py-section-lg bg-light-surface border-b border-light-outline-variant"
          >
            <div className="max-w-6xl mx-auto px-page-margin flex flex-col gap-gutter-xl">
              <div className="flex flex-col gap-gutter-sm max-w-2xl">
                <span className="font-landing-mono text-label-sm text-light-on-surface-variant">
                  WHAT YOU CAN DO
                </span>
                <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
                  Get to know yourself a little better
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
                <article className="h-full p-gutter-xl rounded-[12px] bg-light-surface-container-lowest border border-light-outline-variant flex flex-col gap-gutter-md">
                  <header className="flex items-start justify-between gap-gutter-md">
                    <div className="flex flex-col gap-gutter-xs">
                      <p className="font-landing-mono text-label-sm text-light-on-surface-variant">
                        FAVORITES
                      </p>
                      <h3 className="font-headline text-title-lg text-light-on-surface">
                        Keep the discoveries you love
                      </h3>
                    </div>
                    <span
                      className="material-symbols-outlined !text-headline-md text-landing-accent"
                      aria-hidden="true"
                    >
                      auto_awesome
                    </span>
                  </header>
                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                    Find a trait that reminds you of someone in your family? Save it to your
                    favorites for the next time you’re together.
                  </p>
                </article>

                <article className="h-full p-gutter-xl rounded-[12px] bg-light-surface-container-lowest border border-light-outline-variant flex flex-col gap-gutter-md">
                  <header className="flex items-start justify-between gap-gutter-md">
                    <div className="flex flex-col gap-gutter-xs">
                      <p className="font-landing-mono text-label-sm text-light-on-surface-variant">
                        PRIVATE AI
                      </p>
                      <h3 className="font-headline text-title-lg text-light-on-surface">
                        Ask the question on your mind
                      </h3>
                    </div>
                    <span
                      className="material-symbols-outlined !text-headline-md text-landing-accent"
                      aria-hidden="true"
                    >
                      psychology
                    </span>
                  </header>
                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                    “Why is my sister so much taller than I am?” Ask private AI about your results
                    without having to send us your DNA file.
                  </p>
                </article>

                <article className="h-full p-gutter-xl rounded-[12px] bg-light-surface-container-lowest border border-light-outline-variant flex flex-col gap-gutter-md">
                  <header className="flex items-start justify-between gap-gutter-md">
                    <div className="flex flex-col gap-gutter-xs">
                      <p className="font-landing-mono text-label-sm text-light-on-surface-variant">
                        SAVED RESULTS
                      </p>
                      <h3 className="font-headline text-title-lg text-light-on-surface">
                        Pick up where you left off
                      </h3>
                    </div>
                    <span
                      className="material-symbols-outlined !text-headline-md text-landing-accent"
                      aria-hidden="true"
                    >
                      enhanced_encryption
                    </span>
                  </header>
                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                    Only have five minutes? Save your results on your device and come back whenever
                    you like. They’re encrypted for your privacy.
                  </p>
                </article>

                <article className="h-full p-gutter-xl rounded-[12px] bg-light-surface-container-lowest border border-light-outline-variant flex flex-col gap-gutter-md">
                  <header className="flex items-start justify-between gap-gutter-md">
                    <div className="flex flex-col gap-gutter-xs">
                      <p className="font-landing-mono text-label-sm text-light-on-surface-variant">
                        REPORTS
                      </p>
                      <h3 className="font-headline text-title-lg text-light-on-surface">
                        See what the science says
                      </h3>
                    </div>
                    <span
                      className="material-symbols-outlined !text-headline-md text-landing-accent"
                      aria-hidden="true"
                    >
                      verified
                    </span>
                  </header>
                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                    Start with a report on your traits. If a finding catches your eye, you can see
                    how many people took part in the study and read the original paper.
                  </p>
                </article>
              </div>
            </div>
          </section>

          <section
            id="privacy"
            className="py-section-md md:py-section-lg bg-light-surface-bright border-b border-light-outline-variant"
          >
            <div className="max-w-6xl mx-auto px-page-margin flex flex-col gap-gutter-xl">
              <div className="flex flex-col gap-gutter-sm max-w-2xl">
                <span className="font-landing-mono text-label-sm text-light-on-surface-variant">
                  PRIVACY
                </span>
                <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
                  Your DNA belongs to you.
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant max-w-prose text-pretty">
                  Your phone or computer compares your DNA with published research. You can see your
                  matches without sending us a copy of your DNA file.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
                <div className="p-gutter-lg rounded-[12px] bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-gutter-sm">
                  <div className="inline-flex items-center gap-gutter-sm text-light-on-surface">
                    <span className="material-symbols-outlined !text-title-lg" aria-hidden="true">
                      shield_lock
                    </span>
                    <h3 className="font-headline text-title-lg">Explore without signing up</h3>
                  </div>
                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                    You can see your matches without creating an account or telling us your name or
                    email address.
                  </p>
                </div>

                <div
                  id="private-ai"
                  className="scroll-mt-24 p-gutter-lg rounded-[12px] bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-gutter-sm"
                >
                  <div className="inline-flex items-center gap-gutter-sm text-light-on-surface">
                    <span className="material-symbols-outlined !text-title-lg" aria-hidden="true">
                      tune
                    </span>
                    <h3 className="font-headline text-title-lg">How private AI works</h3>
                  </div>
                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                    When you choose nilAI, your device sends your question and relevant results over
                    an encrypted connection. A protected space on the server keeps the conversation
                    hidden from the people who run it.
                  </p>
                </div>

                <div className="p-gutter-lg rounded-[12px] bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-gutter-sm">
                  <div className="inline-flex items-center gap-gutter-sm text-light-on-surface">
                    <span className="material-symbols-outlined !text-title-lg" aria-hidden="true">
                      code
                    </span>
                    <h3 className="font-headline text-title-lg">See how it works</h3>
                  </div>
                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                    We publish the app’s{' '}
                    <a
                      className="text-landing-accent underline underline-offset-4"
                      href="https://github.com/Monadic-DNA/Explorer"
                    >
                      source code on GitHub
                    </a>{' '}
                    so anyone can check how we handle DNA files and AI requests.
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section
            id="faq"
            className="py-section-md md:py-section-lg bg-light-surface border-b border-light-outline-variant"
          >
            <div className="max-w-3xl mx-auto px-page-margin flex flex-col gap-gutter-xl">
              <div className="flex flex-col gap-gutter-sm">
                <span className="font-landing-mono text-label-sm text-light-on-surface-variant">
                  FAQ
                </span>
                <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
                  Before you get started
                </h2>
              </div>

              <div className="flex flex-col gap-gutter-sm">
                <details
                  className="group rounded-[12px] bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg"
                  open
                >
                  <summary className="flex items-center justify-between gap-gutter-md cursor-pointer list-none font-title text-title-md text-light-on-surface">
                    <span>Which DNA files can I use?</span>
                    <span
                      className="material-symbols-outlined !text-title-lg text-light-on-surface-variant shrink-0"
                      aria-hidden="true"
                    >
                      expand_more
                    </span>
                  </summary>
                  <p className="mt-gutter-md font-body text-body-md text-light-on-surface-variant text-pretty">
                    If you’ve already taken a DNA test, you may have everything you need. You can
                    use a raw DNA file from 23andMe, AncestryDNA, MyHeritage, FamilyTreeDNA, Living
                    DNA, Monadic DNA or another compatible provider.
                  </p>
                </details>

                <details className="group rounded-[12px] bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg">
                  <summary className="flex items-center justify-between gap-gutter-md cursor-pointer list-none font-title text-title-md text-light-on-surface">
                    <span>Can I get a DNA test through Monadic DNA?</span>
                    <span
                      className="material-symbols-outlined !text-title-lg text-light-on-surface-variant shrink-0"
                      aria-hidden="true"
                    >
                      expand_more
                    </span>
                  </summary>
                  <p
                    id="dna-testing"
                    className="scroll-mt-40 mt-gutter-md font-body text-body-md text-light-on-surface-variant text-pretty"
                  >
                    You can{' '}
                    <a
                      href={testingForm}
                      className="text-landing-accent underline underline-offset-4"
                    >
                      preregister for private DNA testing
                    </a>
                    . Once a group is ready, the lab uses a kit ID in place of your name to process
                    your sample. In the meantime, you can try the app with sample DNA.
                  </p>
                </details>

                <details className="group rounded-[12px] bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg">
                  <summary className="flex items-center justify-between gap-gutter-md cursor-pointer list-none font-title text-title-md text-light-on-surface">
                    <span>What information leaves my device?</span>
                    <span
                      className="material-symbols-outlined !text-title-lg text-light-on-surface-variant shrink-0"
                      aria-hidden="true"
                    >
                      expand_more
                    </span>
                  </summary>
                  <p className="mt-gutter-md font-body text-body-md text-light-on-surface-variant text-pretty">
                    Your DNA file stays on your device while the app looks for matches. If you use
                    AI, your chosen provider can receive your questions, chat history, relevant
                    results, profile details and attachments. Other providers may handle this
                    information differently from nilAI. Research searches can also send queries to
                    Monadic DNA’s servers. On Android, you can choose to back up an encrypted copy
                    of your data to Google Drive.
                  </p>
                </details>

                <details className="group rounded-[12px] bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg">
                  <summary className="flex items-center justify-between gap-gutter-md cursor-pointer list-none font-title text-title-md text-light-on-surface">
                    <span>Can I get reminders about new traits?</span>
                    <span
                      className="material-symbols-outlined !text-title-lg text-light-on-surface-variant shrink-0"
                      aria-hidden="true"
                    >
                      expand_more
                    </span>
                  </summary>
                  <p className="mt-gutter-md font-body text-body-md text-light-on-surface-variant text-pretty">
                    Yes. In the Android app, you can turn on a daily notification about one trait, a
                    weekly digest of your highlights, or both.
                  </p>
                </details>

                <details className="group rounded-[12px] bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg">
                  <summary className="flex items-center justify-between gap-gutter-md cursor-pointer list-none font-title text-title-md text-light-on-surface">
                    <span>What can a research match tell me?</span>
                    <span
                      className="material-symbols-outlined !text-title-lg text-light-on-surface-variant shrink-0"
                      aria-hidden="true"
                    >
                      expand_more
                    </span>
                  </summary>
                  <p className="mt-gutter-md font-body text-body-md text-light-on-surface-variant text-pretty">
                    Monadic DNA looks through more than a million links between genetic variants and
                    traits in the{' '}
                    <a
                      className="text-landing-accent underline underline-offset-4"
                      href="https://www.ebi.ac.uk/gwas/"
                    >
                      GWAS Catalog
                    </a>
                    . A match means you carry a variant that researchers linked to a trait in a
                    group of people. You might carry a variant linked to freckles and have none
                    yourself. These findings can’t diagnose a medical condition.
                  </p>
                </details>
              </div>

              <div className="pt-gutter-xs">
                <a
                  href="https://monadicdna.com/faq"
                  className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-landing-accent hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary rounded-[4px]"
                >
                  <span>Read all FAQs</span>
                  <span className="material-symbols-outlined !text-title-md" aria-hidden="true">
                    arrow_forward
                  </span>
                </a>
              </div>
            </div>
          </section>

          <section id="download" className="py-section-md md:py-section-lg bg-light-surface-bright">
            <div className="max-w-4xl mx-auto px-page-margin text-center flex flex-col items-center gap-gutter-lg">
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
                What will you discover first?
              </h2>
              <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
                Bring your DNA file or take a look around with sample DNA.
              </p>

              <PlatformLinks />
            </div>
          </section>
        </main>

        <footer className="bg-light-inverse-surface text-light-inverse-on-surface py-section-sm border-t border-dark-outline-variant">
          <div className="max-w-6xl mx-auto px-page-margin flex flex-col gap-gutter-xl">
            <div className="flex flex-col md:flex-row justify-between gap-gutter-xl">
              <div className="flex flex-col gap-gutter-md">
                <div className="inline-flex items-center gap-gutter-sm">
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden="true"
                    className="shrink-0 text-light-inverse-on-surface"
                  >
                    <path
                      d="M12 2L14.8 9.2L22 12L14.8 14.8L12 22L9.2 14.8L2 12L9.2 9.2L12 2Z"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinejoin="round"
                    ></path>
                    <circle cx="12" cy="12" r="2.25" fill="currentColor"></circle>
                  </svg>
                  <span className="font-headline text-title-lg text-light-inverse-on-surface">
                    Monadic DNA
                  </span>
                </div>
                <p className="font-body text-body-md text-dark-on-surface-variant max-w-sm">
                  Explore your DNA privately on your phone or computer.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-gutter-xl">
                <div className="flex flex-col gap-gutter-sm">
                  <span className="font-landing-mono text-label-sm text-dark-on-surface-variant">
                    RESOURCES
                  </span>
                  <a
                    href="#explorer"
                    className="font-body text-body-md text-light-inverse-on-surface hover:underline"
                  >
                    Blog
                  </a>
                  <a
                    href="#faq"
                    className="font-body text-body-md text-light-inverse-on-surface hover:underline"
                  >
                    FAQ
                  </a>
                  <a
                    href="#privacy"
                    className="font-body text-body-md text-light-inverse-on-surface hover:underline"
                  >
                    Press
                  </a>
                  <a
                    href="#capabilities"
                    className="font-body text-body-md text-light-inverse-on-surface hover:underline"
                  >
                    Step-by-Step Guide
                  </a>
                </div>

                <div className="flex flex-col gap-gutter-sm">
                  <span className="font-landing-mono text-label-sm text-dark-on-surface-variant">
                    COMMUNITY
                  </span>
                  <a
                    href="https://github.com/Monadic-DNA/Explorer"
                    className="font-body text-body-md text-light-inverse-on-surface hover:underline"
                  >
                    GitHub
                  </a>
                  <a
                    href="#download"
                    className="font-body text-body-md text-light-inverse-on-surface hover:underline"
                  >
                    X / Bluesky
                  </a>
                  <a
                    href="#download"
                    className="font-body text-body-md text-light-inverse-on-surface hover:underline"
                  >
                    LinkedIn
                  </a>
                  <a
                    href="#download"
                    className="font-body text-body-md text-light-inverse-on-surface hover:underline"
                  >
                    Discourse
                  </a>
                </div>
              </div>
            </div>

            <div className="pt-gutter-lg border-t border-dark-outline-variant flex flex-col sm:flex-row items-start sm:items-center justify-between gap-gutter-md">
              <span className="font-landing-mono text-label-sm text-dark-on-surface-variant">
                © 2026 Recherché Inc
              </span>
              <span className="font-landing-mono text-label-sm text-dark-on-surface-variant">
                hello@monadicdna.com
              </span>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}
