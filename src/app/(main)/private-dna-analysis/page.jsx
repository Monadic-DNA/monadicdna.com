import Reading from '@/components/reading';
import { metadataFor } from '@/lib/site-metadata';

const path = '/private-dna-analysis';
export const metadata = metadataFor(path);

export default function Page() {
  return (
    <Reading
      path={path}
      intro="You can read the research behind your traits without sending your raw DNA file to Monadic DNA. Here’s how to keep the process on your own device and where you have a choice."
      related={['/privacy', '/dna-ai', '/alternatives/promethease', '/guide']}
    >
      <h2>Before you open the file</h2>
      <p>
        Choose a device only you use, with a screen lock. Check where your browser saves downloads.
        A synced folder can make a cloud copy before you even open the app. If you unzip an archive,
        you’ll have two copies to keep track of.
      </p>
      <h2>Match without signing in</h2>
      <p>
        Select your file in the app. On the web, the browser downloads a research catalog and
        compares it with your file locally. The mobile app includes the catalog. You can browse
        matches and study details without giving Monadic DNA your name or email.
      </p>
      <p>
        Your file stays local during matching. Visiting the website still involves ordinary web
        requests and analytics. Following a PubMed link opens another site.
      </p>
      <h2>Choose whether to use AI</h2>
      <p>
        For a reading session that keeps results on your device, browse the studies and skip AI
        explanations, reports and Chat. Hosted AI can receive questions and relevant genetic
        results. The <a href="/dna-ai">AI guide</a> explains the options, including a local model.
      </p>
      <h2>Decide what to keep</h2>
      <p>
        On the web, use a passphrase to save encrypted results. On mobile, your screen lock protects
        access. Leave optional cloud backup off if you want only a local copy.
      </p>
      <p>
        To clear your results, follow the <a href="/faq#delete-data">deletion instructions</a>.
        Check Downloads, the trash, exported PDFs and any backups separately. Clearing the app won’t
        erase those copies.
      </p>
    </Reading>
  );
}
