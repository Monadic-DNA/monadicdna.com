import Image from 'next/image';
import { ArrowDown, KeyRound, Sparkles } from 'lucide-react';
import LandingHeader from '@/components/landing-header';
import DataJourney from './data-journey';
import Policy from './policy';
import '../landing.css';
import './privacy.css';

export const revalidate = 300;

export const metadata = {
  title: 'Your privacy and our privacy policy | Monadic DNA',
  description:
    'See where your DNA file stays, what happens when you use AI, and how to save or delete your results. Read the full Monadic DNA privacy policy.',
  alternates: { canonical: 'https://monadicdna.com/privacy' },
};

const questions = [
  {
    id: 'ai',
    title: 'What does private AI mean?',
    answer: (
      <>
        <p>
          Our default AI provider, nilAI, uses{' '}
          <strong>trusted execution environments (TEEs)</strong>. A TEE is a private workspace on a
          remote server. Its hardware is designed to keep your question and results hidden even from
          the people running the server.
        </p>
        <p>
          If you ask about a trait, your device sends your question and relevant results directly to
          nilAI over an encrypted connection. You can also explore your matches without using AI.
        </p>
        <p>
          You can{' '}
          <a href="/faq#ai-providers">compare nilAI, Hugging Face and local AI with Ollama</a> or{' '}
          <a href="#section-4">see what each provider receives</a>.
        </p>
      </>
    ),
  },
  {
    id: 'search',
    title: 'Who can see what I search for?',
    answer: (
      <p>
        When you search studies, your search text goes to Monadic DNA’s servers. Chat and Research
        can also send questions, search terms or parts of attached documents to find relevant
        studies. Some text may appear in caches or logs. Leave names and other identifying details
        out of questions and files whenever possible.
      </p>
    ),
  },
  {
    id: 'backups',
    title: 'What happens if I switch phones?',
    answer: (
      <p>
        Optional sync encrypts records on your phone before sending them to your own iCloud or
        Google Drive account. It works between devices on the same platform. Recovery depends on
        your account and access to the sync key.{' '}
        <a href="/faq#app-reinstall">Check your backup before switching phones.</a>
      </p>
    ),
  },
  {
    id: 'deletion',
    title: 'How do I remove my results?',
    answer: (
      <>
        <p>
          On the web, open My Data, choose Delete Saved Data on This Device and close any tabs with
          your results open. On your phone, open Vault and backups. Turn off sync first if you want
          to delete the live cloud records, then choose Delete data from this device.
        </p>
        <p>
          Delete exported files separately. Copies can remain on other devices and in provider
          backups. Another device with sync enabled can recreate cloud records.{' '}
          <a href="/faq#delete-data">See the deletion steps.</a>
        </p>
      </>
    ),
  },
  {
    id: 'analytics',
    title: 'Does the website use cookies or advertising tools?',
    answer: (
      <>
        <p>
          This site uses Google Analytics. The web app also uses Google, Reddit and X tools to
          measure advertising. Events such as opening a DNA file, searching or buying a report can
          reveal that you use DNA features. The iOS and Android apps don’t include these web
          trackers.
        </p>
        <p>
          You can limit tracking in your browser settings or with a content blocker. Sign-in and
          payments may need cookies.
        </p>
      </>
    ),
  },
  {
    id: 'payments',
    title: 'Does Monadic DNA keep customer records?',
    answer: (
      <>
        <p>
          Monadic DNA doesn’t maintain its own database of customer accounts. You can open your DNA
          file and explore your matches without signing up.
        </p>
        <p>
          If you choose to sign in or pay, the services you use keep their own records. Apple and
          Google handle mobile purchases. On the web, we use Dynamic for sign-in and Stripe for card
          payments. The app checks purchase details to unlock paid features. Payments made on a
          public blockchain are permanent and visible to anyone.
        </p>
      </>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <div className="landing privacy-page font-body antialiased">
      <LandingHeader />
      <main>
        <section className="privacy-width privacy-hero">
          <div>
            <p className="privacy-kicker">Privacy at Monadic DNA</p>
            <h1>Your DNA belongs to you.</h1>
            <p className="privacy-lead">
              Your DNA file opens on your own device. Exploring your matches doesn’t create a
              customer record with Monadic DNA. We don’t sell or rent your genetic data.
            </p>
            <a className="privacy-button" href="#policy">
              Read the full privacy policy <ArrowDown size={18} aria-hidden="true" />
            </a>
          </div>
          <div className="privacy-art" aria-hidden="true">
            <Image
              src="/images/privacy/home-nucleotide-peek.svg"
              width={360}
              height={154}
              alt=""
              priority
            />
            <div className="privacy-pocket">
              <span />
              <span />
              <span />
              <Image src="/images/privacy/dial-vault.svg" width={106} height={106} alt="" />
            </div>
            <Sparkles size={33} />
            <KeyRound size={42} />
          </div>
        </section>
        <DataJourney />
        <section className="privacy-width privacy-questions">
          <div>
            <p className="privacy-kicker">Your choices</p>
            <h2>What leaves my device?</h2>
            <p>Choose a question to see where your information goes and what you can control.</p>
          </div>
          <div>
            {questions.map(({ id, title, answer }) => (
              <details key={id} name="choices">
                <summary>{title}</summary>
                <div id={id}>{answer}</div>
              </details>
            ))}
          </div>
        </section>
        <Policy />
      </main>
      <footer className="privacy-width privacy-contact">
        <div>
          <h2>Questions about your privacy?</h2>
          <p>Please leave your DNA file and personal results out of your email.</p>
        </div>
        <a href="mailto:support@monadicdna.com">support@monadicdna.com</a>
      </footer>
    </div>
  );
}
