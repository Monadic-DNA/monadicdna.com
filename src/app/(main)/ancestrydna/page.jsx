import Reading from '@/components/reading';
import { metadataFor } from '@/lib/site-metadata';

const path = '/ancestrydna';
export const metadata = metadataFor(path);

export default function Page() {
  return (
    <Reading
      path={path}
      intro="The same file you use to explore your roots can also help you look into family quirks. Start with a familiar one. Who in your family is up before the alarm?"
      related={['/guide/ancestry', '/analyze-dna', '/science', '/dna-ai']}
    >
      <h2>Start with your DNA download</h2>
      <p>
        In Ancestry, go to the DNA settings for your test. Follow the{' '}
        <a href="/guide/ancestry">illustrated download steps</a> and unzip the archive. Choose the
        DNA text file. A GEDCOM export contains family relationships and won’t work here.
      </p>
      <p>
        Import the file on your phone or select it under My Data on the web. Monadic DNA compares
        your markers with genetic studies. Your family tree and list of relatives stay in Ancestry.
      </p>
      <h2>Explore a family resemblance</h2>
      <p>
        Browse Sleep and look for morningness or chronotype, the timing you tend to prefer for sleep
        and activity. If you find a match, open the paper. A{' '}
        <a href="https://pubmed.ncbi.nlm.nih.gov/30696823/">study of nearly 700,000 people</a>{' '}
        looked at many regions of DNA associated with morning preference.
      </p>
      <p>
        Think about the time you wake up on a day with no alarm. Does that sound more like the trait
        in the paper than your weekday routine?
      </p>
      <h2>What if my sibling gets a different result?</h2>
      <p>
        Siblings can inherit different combinations of markers. Two tests may also cover different
        positions. Check whether you’re looking at the same marker and study before comparing. A
        missing result says nothing about whether someone enjoys mornings.
      </p>
      <p>
        If you both want to compare notes, each of you can open your own file on your own device and
        choose which discoveries to share.
      </p>
    </Reading>
  );
}
