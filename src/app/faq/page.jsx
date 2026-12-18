import { metadataFor } from '@/lib/site-metadata';
import LandingHeader from '@/components/landing-header';
import { iosBeta, testingForm, webApp, sampleDNA } from '@/lib/app-links';
import Question from './question';
import '../landing.css';

export const metadata = metadataFor('/faq');

const sections = [
  {
    id: 'user-faq',
    title: 'Getting started',
    questions: [
      {
        id: 'try-it',
        question: 'Can I try Monadic DNA before I take a test?',
        answer: (
          <p>
            Yes. <a href={sampleDNA}>Try the web app with sample DNA</a> to see real examples of
            research matches and ask questions in Chat. If you already have results open, the app
            keeps those in place.
          </p>
        ),
      },
      {
        id: 'ios-beta',
        question: 'How do I try Monadic DNA on my iPhone or iPad?',
        answer: (
          <p>
            Install TestFlight from the App Store, then open the{' '}
            <a href={iosBeta}>Monadic DNA beta invitation</a> on your iPhone or iPad.
            Accept the invitation and tap Install.
          </p>
        ),
      },
      {
        id: 'supported-services',
        question: 'Can I use a DNA test I’ve already taken?',
        answer: (
          <>
            <p>
              Yes, if you can download your raw DNA data. We support common exports from 23andMe,
              AncestryDNA, MyHeritage, FamilyTreeDNA, Living DNA, Mapmygenome and Monadic DNA.
            </p>
            <p>
              Look for the raw data file in your testing account. A PDF of your results or an
              ancestry chart won’t work. If you received a ZIP archive, unzip it first. See the{' '}
              <a href="/guide">download guides</a>.
            </p>
          </>
        ),
      },
      {
        id: 'import',
        question: 'How do I open my file?',
        answer: (
          <>
            <p>
              On iPhone or Android, choose the import option and select the file on your phone. In
              the <a href={webApp}>web app</a>, open <strong>My Data</strong> and choose a
              compatible .txt, .tsv, .csv or .gz file.
            </p>
            <p>
              Your device looks for matches in published research. The guided tour introduces five
              traits to help you get started. Read{' '}
              <a href="/science">how to interpret a match</a>.
            </p>
          </>
        ),
      },
      {
        id: 'email-requirement',
        question: 'Do I have to give you my name or email?',
        answer:
          'You can open a DNA file and explore your matches without a name, email address or account. You may need to sign in for a web subscription. On your phone, purchases and optional cloud sync use your Apple or Google account.',
      },
      {
        id: 'multiple-files',
        question: 'Can I combine files from two testing services?',
        answer:
          'The app works with one DNA file at a time. Opening a different file can replace your current results and favorites. Keep the originals and export anything you want to keep before switching.',
      },
      {
        id: 'family-upload',
        question: 'Can I look at a family member’s results?',
        answer:
          'Only with their permission. For the clearest separation, have them open their file on their own device or in a separate browser profile. There are no separate family profiles within one set of results.',
      },
      {
        id: 'pet-dna',
        question: 'Can I use my pet’s DNA file?',
        answer: 'Monadic DNA uses studies of human DNA. It can’t interpret a pet’s results.',
      },
    ],
  },
  {
    id: 'discoveries',
    title: 'Your results',
    questions: [
      {
        id: 'insights-science',
        question: 'What does a match tell me?',
        answer: (
          <>
            <p>
              Imagine you carry a DNA variant that researchers linked to freckling. You might have a
              face full of freckles, or none at all. A match tells you what researchers found across
              a group of people. It can’t predict a trait with certainty or diagnose a condition.
            </p>
            <p>
              We draw on the <a href="https://www.ebi.ac.uk/gwas/">GWAS Catalog</a>. Open a trait to
              see the evidence, the size of the study and a link to the paper on PubMed.
            </p>
          </>
        ),
      },
      {
        id: 'discover-traits',
        question: 'What can I explore after the first five traits?',
        answer:
          'Browse topics like sleep and nutrition, save favorites or open My DNA Story to read illustrated chapters based on your matches. Different tests cover different parts of your DNA, so the traits you see can vary.',
      },
      {
        id: 'notifications',
        question: 'Can I get a new discovery each day?',
        answer:
          'On your phone, you can turn on daily trait notifications, a Sunday digest or both. Revisit past discoveries in your journal and add notes about what rings true for you.',
      },
      {
        id: 'premium',
        question: 'What’s free, and what does Premium include?',
        answer: (
          <>
            <p>
              You can explore matches, ask questions in Chat, run the Health report and read the
              first chapter of My DNA Story for free.
            </p>
            <p>
              Premium includes the complete story, optional AI reflections and an illustrated PDF.
              It also unlocks Research in Chat and the Healthspan, Top Traits and Overview reports.
            </p>
            <p>
              If you only want one premium report, you can buy a single run. Check the price in the
              app before you buy.
            </p>
          </>
        ),
      },
      {
        id: 'report-time',
        question: 'How long does a report take?',
        answer:
          'Once your matches are ready, the time it takes to write a report depends on your connection and how busy the AI service is. You can read the underlying studies without generating a report.',
      },
      {
        id: 'export-data',
        question: 'Can I export my results?',
        answer: (
          <>
            <p>
              Yes. You can save reports and chats as PDFs on iOS, Android and the web. On your
              phone, use the PDF or share option. In your browser, choose <strong>Print</strong> and
              select <strong>Save as PDF</strong> in the print dialog.
            </p>
            <p>
              Premium also lets you save My DNA Story as an illustrated PDF on all three platforms.
            </p>
            <p>
              To share just one trait, make a discovery card and choose which details to include.
              Check the preview before sending it.
            </p>
          </>
        ),
      },
    ],
  },
  {
    id: 'privacy',
    title: 'Privacy and AI',
    questions: [
      {
        id: 'data-access',
        question: 'Do you need a copy of my DNA file?',
        answer:
          'No. Your browser or phone compares your DNA with published research on your device. You can explore the matches without uploading your file to us or turning on AI.',
      },
      {
        id: 'private-ai',
        question: 'How does private AI work?',
        answer: (
          <>
            <p>
              When you use nilAI, your device sends your question and relevant results over an
              encrypted connection to a protected area on a remote server. This area, called a
              trusted execution environment, is designed to keep the contents hidden from the people
              running the server.
            </p>
            <p>
              You can{' '}
              <a href="https://docs.nillion.com/build/private-llms/overview">
                read how nilAI protects requests
              </a>
              . If you choose another AI provider, its own privacy practices apply.{' '}
              <a href="/dna-ai">Compare AI options</a>.
            </p>
          </>
        ),
      },
      {
        id: 'ai-providers',
        question: 'Can I use Hugging Face or run AI locally?',
        answer: (
          <>
            <p>Yes. You can choose your AI provider in Monadic DNA on iOS, Android and the web.</p>
            <p>
              <strong>Hugging Face</strong> lets you use a hosted model with your own API key.
              Hugging Face may route your request to another company that runs the model. Check the
              provider’s{' '}
              <a href="https://huggingface.co/docs/inference-providers/security">
                privacy practices
              </a>{' '}
              before sharing results.
            </p>
            <p>
              <strong>Ollama</strong> lets you run a model on your own computer. Start a local model
              in <a href="https://ollama.com/">Ollama</a>, then enter its server address, port and
              model name in the app’s AI settings. If you connect from your phone, your questions
              and relevant results travel to that computer.
            </p>
            <p>
              Even with a local model, looking up studies can send your question or search terms to
              Monadic DNA’s servers.
            </p>
          </>
        ),
      },
      {
        id: 'data-sharing',
        question: 'What information can leave my device?',
        answer: (
          <>
            <p>
              Depending on what you ask, AI requests can include relevant genetic results, your
              questions, chat history, profile details and files you attach. Research searches can
              also send search terms, questions and text from attachments to Monadic DNA’s servers.
            </p>
            <p>
              On your phone, you can choose to include health summaries in AI requests. These come
              from Apple Health on iOS or Health Connect on Android. Optional encrypted sync uses
              iCloud or Google Drive.
            </p>
            <p>
              The web app also uses analytics and advertising tools.{' '}
              <a href="/privacy">See what they collect and read our privacy policy.</a>
            </p>
          </>
        ),
      },
      {
        id: 'data-security',
        question: 'How are my saved results protected?',
        answer: (
          <p>
            On the web, a passphrase protects the encrypted results saved in your browser. On your
            phone, you unlock your encrypted data with your device’s screen lock. You can{' '}
            <a href="https://github.com/Monadic-DNA/Explorer">read the app’s code on GitHub</a>.
          </p>
        ),
      },
    ],
  },
  {
    id: 'saving',
    title: 'Saved data',
    questions: [
      {
        id: 'data-storage',
        question: 'Will my results be here when I come back?',
        answer: (
          <>
            <p>
              <strong>On the web</strong>, choose <strong>Save</strong> before closing the tab,
              including after you change your favorites. The first time, you’ll set a passphrase.
              Return to the same browser profile on the same device to unlock your results.
            </p>
            <p>
              <strong>On your phone</strong>, the app keeps your imported data and results on your
              device. You can also turn on encrypted sync in <strong>Vault and backups</strong>.
            </p>
          </>
        ),
      },
      {
        id: 'key-backup',
        question: 'What should I keep a copy of?',
        answer:
          'Keep your original DNA file somewhere private. If you save results on the web, keep your passphrase in a safe place, such as a password manager. A passphrase alone won’t restore data after you clear your browser’s site storage.',
      },
      {
        id: 'key-recovery',
        question: 'What if I forget my web passphrase?',
        answer:
          'We can’t reset it or unlock your saved results. If you still have a tab with your results open, export anything important first. You can then choose Delete Saved Data on the unlock screen and start again with your original file.',
      },
      {
        id: 'app-reinstall',
        question: 'How do I move to a new phone?',
        answer: (
          <>
            <p>
              Moving to another phone on the same platform? On your old phone, open{' '}
              <strong>Vault and backups</strong>, turn on <strong>Sync across your devices</strong>{' '}
              and wait for sync to finish.
            </p>
            <p>
              On iPhone, use the same Apple Account with iCloud and iCloud Keychain enabled. On
              Android, use the same Google account. Restoring on Android requires both the encrypted
              data in Google Drive and the recovery key from Google Play services.
            </p>
            <p>
              Choose <strong>Restore my data</strong> on the new phone when prompted. Check your
              results before erasing the old phone and keep a separate copy of any notes or journal
              entries you want to take with you.
            </p>
            <p>
              Switching between iPhone and Android? Import your original DNA file on the new phone.
              Cloud sync doesn’t transfer data between iCloud and Google Drive.
            </p>
          </>
        ),
      },
      {
        id: 'key-loss',
        question: 'Can I get my results back if I lose my phone?',
        answer:
          'If you enabled sync and the recovery key is available, try restoring on your new phone. Otherwise, you can import your original DNA file again. That will recreate research matches, but it won’t recover personal notes.',
      },
      {
        id: 'delete-data',
        question: 'How do I delete my data?',
        answer: (
          <>
            <p>
              <strong>On the web</strong>, open <strong>My Data</strong> and choose{' '}
              <strong>Delete Saved Data on This Device</strong>. Close any tabs with your results
              still open.
            </p>
            <p>
              <strong>On your phone</strong>, open <strong>Vault and backups</strong>. If you also
              want to remove the synced copy from iCloud or Google Drive, turn off sync while you
              still have access and wait for confirmation. Then choose{' '}
              <strong>Delete data from this device</strong> to remove the local copy.
            </p>
            <p>
              Deleting local data leaves your original file, exports and copies on other devices in
              place. Your cloud provider may also retain backups.
            </p>
          </>
        ),
      },
      {
        id: 'offline-features',
        question: 'Do I need an internet connection?',
        answer:
          'The iOS and Android apps include a research catalog so you can match your file offline. You’ll need internet access for the web app, cloud AI, online study searches and cloud sync. A local model needs a connection to your Ollama server.',
      },
      {
        id: 'offline-insights',
        question: 'Can I read my results on a flight?',
        answer:
          'You can unlock saved matches on your phone offline. You can also export a report as a PDF before you go. Anyone who can open that file can read it, so choose where you save it carefully.',
      },
      {
        id: 'storage-requirements',
        question: 'How much space should I leave on my device?',
        answer:
          'File sizes vary. Allow room for the app, your original file, saved results and any reports you export. For the web app, use a regular browser window if you want your saved results to be there next time.',
      },
    ],
  },
  {
    id: 'testkit-faq',
    title: 'DNA testing',
    questions: [
      {
        id: 'sample-collection',
        question: 'How can I get a DNA test?',
        answer: (
          <p>
            You can <a href={testingForm}>preregister for private DNA testing</a>. We group requests
            so a participating lab can process each sample using a kit ID in place of a name.
            Preregistration records your interest. If you already have a compatible file, you can
            start today without another test.
          </p>
        ),
      },
      {
        id: 'lab-location',
        question: 'Which lab will process my sample?',
        answer:
          'The lab is a separate testing provider. Check the information for your testing group for the lab’s name, location and credentials before deciding whether to take part.',
      },
      {
        id: 'sample-handling',
        question: 'What happens to my sample after testing?',
        answer:
          'The lab’s consent and storage terms explain how long it keeps your sample and how to request destruction. Deleting data in the app doesn’t send a request to the lab.',
      },
      {
        id: 'kit-registration',
        question: 'I already have a kit. How do I register it?',
        answer:
          'Follow the instructions that came with your kit before returning it. If they’re missing or refer to an older app, contact us before sending your sample. Please leave your DNA file and kit code out of the email.',
      },
      {
        id: 'results-timeline',
        question: 'When will I get my results?',
        answer:
          'Timing depends on when your group is ready and how long the lab takes to process your sample. Check your testing provider’s updates for your expected date. Once you receive your raw DNA file, you can open it in Monadic DNA.',
      },
      {
        id: 'company-location',
        question: 'Where is Monadic DNA based?',
        answer:
          'Monadic DNA is based in New York City. If you have a question about the app or testing, you can reach us below.',
      },
    ],
  },
];

export default function FAQPage() {
  return (
    <div
      id="faq"
      className="landing min-h-screen bg-light-surface font-body text-light-on-surface antialiased"
    >
      <LandingHeader />
      <main className="mx-auto max-w-3xl px-page-margin py-12 md:py-16">
        <h1 className="font-headline text-display-lg-mobile md:text-headline-lg text-balance">
          Frequently asked questions
        </h1>
        <nav aria-label="FAQ topics" className="mt-6 flex flex-wrap gap-2">
          {sections.map(({ id, title }) => (
            <a
              key={id}
              href={'#' + id}
              className="rounded-full border border-light-outline-variant px-4 py-2 text-sm text-landing-accent hover:bg-white"
            >
              {title}
            </a>
          ))}
        </nav>
        {sections.map(({ id, title, questions }) => (
          <section key={id} id={id} className="mt-12 scroll-mt-24 space-y-3">
            <h2 className="mb-4 font-headline text-2xl">{title}</h2>
            {questions.map(({ id, question, answer }) => (
              <Question key={id} id={id} title={question}>
                {answer}
              </Question>
            ))}
          </section>
        ))}
        <footer className="mt-12 rounded-xl bg-[#fff4e8] p-6">
          <h2 className="font-headline text-2xl">Still have a question?</h2>
          <p className="mt-2">
            Email{' '}
            <a className="underline text-landing-accent" href="mailto:hello@monadicdna.com">
              hello@monadicdna.com
            </a>
            . Please leave out your DNA file, results and passphrase.
          </p>
        </footer>
      </main>
    </div>
  );
}
