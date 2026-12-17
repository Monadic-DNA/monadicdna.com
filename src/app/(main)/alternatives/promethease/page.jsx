import Reading from '@/components/reading';
import { metadataFor } from '@/lib/site-metadata';

const path = '/alternatives/promethease';
export const metadata = metadataFor(path);

export default function Page() {
  return (
    <Reading
      path={path}
      intro="If you’re looking for a Promethease alternative, two questions will narrow the choice. Where do you want your DNA file processed, and how do you like to read research?"
      related={['/private-dna-analysis', '/science', '/analyze-dna', '/dna-ai']}
    >
      <h2>Where does the file go?</h2>
      <p>
        <a href="https://promethease.com/">Promethease</a> takes a DNA upload and emails a personal
        report. Its <a href="https://promethease.com/privacy">privacy policy</a> says it deletes the
        file and report from the service immediately after sending the report. You’ll have a copy in
        your email.
      </p>
      <p>
        Monadic DNA matches your file on your phone or in your browser. You can browse those matches
        without opening an account. If you choose hosted AI, your question and relevant results go
        to the provider. See <a href="/privacy">how Monadic DNA handles data</a>.
      </p>
      <h2>Will the same findings appear in both?</h2>
      <p>
        Promethease draws on literature cited in <a href="https://www.snpedia.com/">SNPedia</a>.
        Monadic DNA matches markers against associations from the{' '}
        <a href="https://www.ebi.ac.uk/gwas/">GWAS Catalog</a>. Each collection covers different
        research, so you can see different findings from the same file.
      </p>
      <p>
        If you’re comparing a result, first look for the same marker ID, often a number starting
        with “rs”. Then check the paper and which version of the marker the authors studied.
      </p>
      <h2>Which reading experience fits?</h2>
      <p>
        For a one-time report based on SNPedia, look at the sample reports on the Promethease site.
        If you’d like to explore by topic, save individual findings and ask follow-up questions, try
        the Monadic DNA sample below.
      </p>
      <p>
        Neither service can diagnose a condition. Discuss medical questions with a qualified
        clinician.
      </p>
    </Reading>
  );
}
