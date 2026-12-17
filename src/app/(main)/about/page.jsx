import Reading from '@/components/reading';
import { metadataFor } from '@/lib/site-metadata';

const path = '/about';
export const metadata = metadataFor(path);

export default function Page() {
  return (
    <Reading
      path={path}
      intro="Monadic DNA is made by Recherché Inc. We built it for people who want to explore their DNA and read the research behind each finding while keeping control of their file."
      related={['/science', '/privacy', '/faq', '/press']}
    >
      <h2>Where do the findings come from?</h2>
      <p>
        The app uses the GWAS Catalog to connect markers in your file with published research. You
        can follow a study link to PubMed and check what the authors measured. Our{' '}
        <a href="/science">guide to the science</a> walks through an example.
      </p>
      <h2 id="source">Can I see how the app works?</h2>
      <p>
        The <a href="https://github.com/Monadic-DNA/Explorer">app source code</a> is public. The
        repository includes the web and mobile apps, the matching code and the{' '}
        <a href="https://github.com/Monadic-DNA/Explorer/blob/main/LICENSE">license terms</a> for
        personal and commercial use.
      </p>
      <p>
        Read <a href="/privacy">how the app handles your data</a> for an illustrated explanation and
        the full privacy policy.
      </p>
      <h2>How can I report a mistake?</h2>
      <p>
        Email <a href="mailto:hello@monadicdna.com">hello@monadicdna.com</a> with the page address
        or a public link to the paper and a description of what looks wrong. Please leave out your
        DNA file, personal results and medical information.
      </p>
    </Reading>
  );
}
