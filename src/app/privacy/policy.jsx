import { readFile } from 'node:fs/promises';
import path from 'node:path';
import Markdown from 'react-markdown';
import { ExternalLink } from 'lucide-react';

const github = 'https://github.com/Monadic-DNA/Explorer/blob/main/privacy_policy.md';
const source = 'https://raw.githubusercontent.com/Monadic-DNA/Explorer/main/privacy_policy.md';

async function loadPolicy() {
  try {
    const response = await fetch(source, {
      next: { revalidate: 300 },
      signal: AbortSignal.timeout(4500),
      redirect: 'error',
    });
    if (!response.ok) throw new Error(`GitHub returned ${response.status}`);
    const text = await response.text();
    if (!/^# .*privacy policy/im.test(text) || !/^## .*contact/im.test(text)) {
      throw new Error('Unexpected policy document');
    }
    return { text, fallback: false };
  } catch (error) {
    console.warn('Using the bundled Monadic DNA privacy policy.', error.message);
    const text = await readFile(
      path.join(process.cwd(), 'src/app/privacy/privacy_policy.md'),
      'utf8'
    );
    return { text, fallback: true };
  }
}

export default async function Policy() {
  const { text, fallback } = await loadPolicy();
  const headings = text.split('\n').flatMap((line, index) => {
    const title = line.match(/^##\s+(.+)/)?.[1];
    return title
      ? [{ title, line: index + 1, id: 'section-' + (title.match(/^\d+/)?.[0] ?? index + 1) }]
      : [];
  });
  const links = headings.map(({ title, id }) => (
    <a key={id} href={'#' + id}>
      {title}
    </a>
  ));

  return (
    <section id="policy" aria-label="Full privacy policy" className="privacy-document">
      <div className="privacy-width policy-grid">
        <aside>
          <a className="policy-source" href={github}>
            View on GitHub <ExternalLink aria-hidden="true" size={16} />
          </a>
          {fallback && (
            <p role="status" className="policy-warning">
              GitHub couldn’t be reached or verified. This is a saved copy. Check GitHub for any
              updates.
            </p>
          )}
          <nav className="policy-index" aria-label="Policy contents">
            {links}
          </nav>
          <details className="policy-mobile">
            <summary>Jump to a section</summary>
            <nav aria-label="Policy contents">{links}</nav>
          </details>
        </aside>
        <article className="policy-text">
          <Markdown
            skipHtml
            disallowedElements={['img']}
            components={{
              h1: ({ children }) => <h2>{children}</h2>,
              h2: ({ node, children }) => (
                <h3 id={headings.find((h) => h.line === node.position.start.line)?.id}>
                  {children}
                </h3>
              ),
              h3: ({ children }) => <h4>{children}</h4>,
            }}
          >
            {text}
          </Markdown>
          <a href="#policy" className="print:hidden">
            Back to the policy contents ↑
          </a>
        </article>
      </div>
    </section>
  );
}
