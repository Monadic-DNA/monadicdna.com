import Reading from '@/components/reading';
import { sampleDNA } from '@/lib/app-links';
import { metadataFor } from '@/lib/site-metadata';

const path = '/analyze-dna';
export const metadata = metadataFor(path);

export default function Page() {
  return (
    <Reading
      path={path}
      intro="Why do you love early mornings when your sister comes alive at midnight? Your DNA file gives you a way to explore questions like this through published research."
      related={['/23andme', '/ancestrydna', '/private-dna-analysis', '/science']}
    >
      <h2>Start with a question you can answer yourself</h2>
      <p>
        Think about something you know well, like whether you prefer mornings. Write down your
        answer before you look. It’s a good way to notice when a study fits your experience and when
        it doesn’t.
      </p>
      <p>
        You can <a href={sampleDNA}>try Chat with sample DNA</a> first. Ask “What sleep traits are
        in this sample?” The answers describe the sample.
      </p>
      <h2>Find the right file</h2>
      <p>
        Look for a raw data download in your testing account. It contains a list of genetic markers
        and the letters your test recorded at each one. A family tree or a PDF of your results won’t
        work.
      </p>
      <p>
        Monadic DNA reads files from 23andMe, AncestryDNA, MyHeritage, FamilyTreeDNA, Living DNA,
        Mapmygenome and Monadic DNA. See the <a href="/guide">illustrated download guides</a> or{' '}
        <a href="/faq#sample-collection">learn about testing</a>.
      </p>
      <h2>Take the five-trait tour</h2>
      <p>
        Unzip your download if it ends in .zip. Choose the file under My Data in the web app or
        import it on your phone. Your device looks for matches and introduces five of them. You can
        also browse by topic, from sleep to taste.
      </p>
      <h2>Read one study closely</h2>
      <p>
        Open a trait and follow its PubMed link. Did researchers ask people when they liked to wake
        up, or measure when they actually slept? That detail can change how you interpret the
        result. Save interesting traits and add a note about what you’d like to revisit.
      </p>
    </Reading>
  );
}
