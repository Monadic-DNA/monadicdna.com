import Reading from '@/components/reading';
import { metadataFor } from '@/lib/site-metadata';

const path = '/23andme';
export const metadata = metadataFor(path);

export default function Page() {
  return (
    <Reading
      path={path}
      intro="Your 23andMe reports cover a selection of traits. The raw data download lets you look for other studies that examined the same markers your test measured."
      related={['/guide/23andme', '/private-dna-analysis', '/science', '/dna-ai']}
    >
      <h2>Which 23andMe download do I need?</h2>
      <p>
        Request your raw data from Browse Raw Data. The{' '}
        <a href="/guide/23andme">23andMe download guide</a> shows where to find it. When the archive
        is ready, extract the text file. Leave the lines at the top intact and avoid saving it
        through a spreadsheet, which can change the values.
      </p>
      <h2>Can I use an older test?</h2>
      <p>
        Try the original file. Different versions of the test measured different sets of markers. If
        a marker is missing, the file can’t tell you which letters you carry there. A newer study
        can still be relevant if it looked at a marker your older test included.
      </p>
      <h2>Try looking for freckles</h2>
      <p>
        Open My Data in the web app or import your file on your phone. Look for freckling among your
        appearance traits. If you find a match, compare the study description with what you see in
        the mirror.
      </p>
      <p>
        In <a href="https://pubmed.ncbi.nlm.nih.gov/20585627/">a study of common traits</a>,
        participants described their own features. Think about how you would answer a question about
        freckles in winter compared with summer. Those details help explain why a genetic finding
        may only tell part of your story.
      </p>
      <h2>Why might the results differ from my report?</h2>
      <p>
        Check whether the two results use the same marker, definition and study population. A
        finding about one marker answers a narrower question than an estimate that combines many
        markers.
      </p>
    </Reading>
  );
}
