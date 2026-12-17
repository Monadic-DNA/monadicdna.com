import { Building2, Network } from 'lucide-react';
import DataScene from '@/components/data-scene';

const steps = [
  {
    scene: 'file',
    title: 'Open your file',
    text: 'Choose your DNA file on your phone or computer. Your device reads it without uploading it to us.',
    question: 'Do I need an account?',
    detail: (
      <>
        You can see your matches without giving us your name or email. If you’ve already taken a DNA
        test, <a href="/faq#supported-services">see which files you can use</a>.
      </>
    ),
  },
  {
    scene: 'match',
    title: 'Find your matches',
    text: 'The research comes to you. Your device compares your DNA with a catalog of published findings.',
    question: 'How does it work?',
    detail: (
      <>
        Your browser downloads the research catalog. The mobile app comes with a copy. Both look for
        genetic variants you carry right on your device. <a href="#search">Searching for studies</a>{' '}
        is a separate online step.
      </>
    ),
  },
  {
    scene: 'ai',
    title: 'Ask private AI',
    text: 'If you ask about a trait, your question and relevant results travel to your chosen AI provider.',
    question: 'What does nilAI see?',
    detail: (
      <>
        The default service, nilAI, processes your request inside a trusted execution environment
        (TEE). This protected space on a remote server is designed to shield your request from the
        server operator. Results can include specific variants and your genotype.{' '}
        <a href="/faq#ai-providers">Compare AI options</a>.
      </>
    ),
  },
  {
    scene: 'save',
    title: 'Keep or delete',
    text: 'Your saved results are encrypted. On your phone, you can also choose to sync an encrypted copy to your own cloud account.',
    question: 'Where is my copy?',
    detail: (
      <>
        On the web, select Save and set a passphrase to keep results in this browser. Your phone
        saves them automatically behind your screen lock. Optional sync uses iCloud or Google Drive.{' '}
        <a href="/faq#delete-data">See how to delete copies</a>.
      </>
    ),
  },
];

export default function DataJourney() {
  return (
    <section className="privacy-steps" id="journey" aria-labelledby="journey-title">
      <div className="privacy-width">
        <div className="journey-intro">
          <p className="privacy-kicker">A closer look</p>
          <h2 id="journey-title">Where does your DNA go?</h2>
          <p>
            Your original file stays on your device during matching. You decide whether to use AI or
            turn on sync.
          </p>
        </div>
        <ol className="journey-list">
          {steps.map(({ scene, title, text, question, detail }, index) => (
            <li key={scene}>
              <article>
                <DataScene scene={scene} />
                <span className="journey-number" aria-hidden="true">
                  {index + 1}
                </span>
                <h3>{title}</h3>
                <p>{text}</p>
                <details>
                  <summary>{question}</summary>
                  <p>{detail}</p>
                </details>
              </article>
            </li>
          ))}
        </ol>
        <div className="journey-records">
          <section>
            <h3>
              <Building2 aria-hidden="true" />
              What Monadic DNA handles
            </h3>
            <p>
              We don’t keep a customer database of DNA files or matches. Our servers handle study
              searches and may keep search text in caches or logs. The web app also uses{' '}
              <a href="#analytics">analytics and advertising tools</a>.
            </p>
          </section>
          <section>
            <h3>
              <Network aria-hidden="true" />
              What other services handle
            </h3>
            <p>
              Your AI provider receives the requests you send. Apple or Google stores encrypted
              backups if you turn on sync. If you subscribe, sign-in and payment providers keep{' '}
              <a href="#payments">account and purchase records</a>.
            </p>
          </section>
        </div>
      </div>
    </section>
  );
}
