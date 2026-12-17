import Reading from '@/components/reading';
import { metadataFor } from '@/lib/site-metadata';

const path = '/dna-ai';
export const metadata = metadataFor(path);

export default function Page() {
  return (
    <Reading
      path={path}
      intro="Start with a single trait. Ask what the researchers measured, who took part and how much the result tells you about yourself. You can try this with sample DNA before opening your own file."
      related={['/privacy', '/science', '/private-dna-analysis', '/faq']}
    >
      <h2>What should I ask first?</h2>
      <p>
        If a sleep finding catches your eye, try “Did the researchers measure sleep with a device or
        ask people when they prefer to wake up?” Then ask “How large was the difference between
        groups?” If the study summary doesn’t give a number, ask which details are missing.
      </p>
      <p>
        Open the paper on PubMed to check the answer. AI can misread a study or fill in a gap. Treat
        the explanation as a starting point for reading.
      </p>
      <h2>What does private AI mean here?</h2>
      <p>
        With <a href="https://docs.nillion.com/build/private-llms/overview">nilAI</a>, your question
        travels over an encrypted connection to a protected area of a remote server. This trusted
        execution environment (TEE) is designed to keep the conversation private even from the
        people who run the server.
      </p>
      <p>
        Depending on what you ask, the request can include matched results, genotype letters,
        conversation history, profile details and attachments. You can explore matches without using
        AI.
      </p>
      <h2>Can I choose where the model runs?</h2>
      <p>
        With Hugging Face, you supply your own API key. Requests may go to a hosted inference
        provider. Check the provider’s terms before sharing results.
      </p>
      <p>
        With Ollama, you point the app at a model you run yourself. For local processing, use a
        computer you control. A remote Ollama address sends the request to that computer.
      </p>
      <p>
        Research searches can still send search terms and excerpts to external services, even with a
        local model. See the <a href="/privacy#policy">privacy policy</a> for details.
      </p>
    </Reading>
  );
}
