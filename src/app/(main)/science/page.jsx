import Reading from '@/components/reading';
import { metadataFor } from '@/lib/site-metadata';

const path = '/science';
export const metadata = metadataFor(path);

export default function Page() {
  return (
    <Reading
      path={path}
      intro="A match means your DNA file contains a marker that researchers have studied. To understand what they found, start with the question they asked."
      related={['/analyze-dna', '/ancestrydna', '/dna-ai', '/about']}
    >
      <h2>From a DNA marker to a study</h2>
      <p>
        In a genome-wide association study (GWAS), researchers look for genetic differences that
        occur more often in people with a particular trait. The{' '}
        <a href="https://www.ebi.ac.uk/gwas/docs/methods/criteria/">GWAS Catalog</a> collects
        reported associations from studies that meet its criteria. One paper can contribute many
        associations.
      </p>
      <p>
        Monadic DNA compares markers in your file with those records on your device. A trait card
        lets you follow a finding back to the paper. If your test skipped a marker, the app can’t
        read it from your file.
      </p>
      <h2>A worked example from sleep research</h2>
      <p>
        In <a href="https://pubmed.ncbi.nlm.nih.gov/30696823/">a study of morning preference</a>,
        researchers analyzed data from 697,828 people. They also looked at activity monitor data in
        a smaller group. Preference and measured sleep timing answer related questions, and the
        distinction matters if you want to understand your own sleep.
      </p>
      <p>
        A match at one of the markers in that paper can’t tell you what time to set your alarm. Many
        genetic and everyday factors influence when you sleep.
      </p>
      <h2>What makes a result worth a closer look?</h2>
      <p>
        Check who took part and how many people were studied. A large study gives researchers more
        power to detect small differences. How closely the participants resemble you and how the
        researchers defined the trait also matter.
      </p>
      <p>
        A small p-value tells you how unusual the data would be under a model with no association.
        Look for the effect size to see how large the difference was. A statistically strong finding
        can describe a very small difference.
      </p>
      <h2>Can a match tell me if I have a condition?</h2>
      <p>
        No. An association alone cannot establish cause or diagnose a condition. If a finding
        worries you, bring the paper to a clinician or genetic counselor.{' '}
        <a href="https://medlineplus.gov/genetics/understanding/genomicresearch/gwastudies/">
          MedlinePlus explains how these studies work
        </a>
        .
      </p>
    </Reading>
  );
}
