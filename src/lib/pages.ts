export const origin = 'https://monadicdna.com';

function page(title: string, description: string, art: string, archived = false) {
  return { title, description, art, archived };
}

// Each public page has one canonical path, used for search, sharing and navigation.
export const pages = {
  '/': page(
    'Monadic DNA | Private DNA analysis on your device',
    'Explore traits, read genetic studies and ask private AI about your results. Match your DNA file on your device without a name, account or upload.',
    'moon'
  ),
  '/faq': page(
    'Frequently asked questions',
    'Find supported DNA files, free and Premium features, AI options, and instructions for saving, exporting or deleting your results.',
    'library'
  ),
  '/privacy': page(
    'DNA privacy and privacy policy',
    'See where your DNA file stays, what happens when you use AI, and how to save or delete your results. Read the full Monadic DNA privacy policy.',
    'garden'
  ),
  '/guide': page(
    'How to download your raw DNA data',
    'Find illustrated instructions for downloading raw data from 23andMe or AncestryDNA and opening the file on your own device.',
    'library'
  ),
  '/guide/23andme': page(
    'How to download your 23andMe raw data',
    'Follow the screenshots to request your 23andMe raw data, download the archive and find the text file inside.',
    'mirror'
  ),
  '/guide/ancestry': page(
    'How to download your AncestryDNA raw data',
    'Follow the screenshots to request a copy of your DNA data from Ancestry, confirm the request and save the file.',
    'garden'
  ),
  '/analyze-dna': page(
    'What can you learn from a raw DNA file?',
    'Follow a trait from your DNA file to a published study. Try sample DNA or bring a file from 23andMe, AncestryDNA and other testing services.',
    'moon'
  ),
  '/23andme': page(
    'How to analyze your 23andMe raw data',
    'Use your existing 23andMe file to explore traits like freckling. Learn how to check a match against the original study on your device.',
    'mirror'
  ),
  '/ancestrydna': page(
    'Explore traits with your AncestryDNA file',
    'Go beyond family trees with your AncestryDNA download. Explore sleep preferences and learn why relatives can see different results.',
    'garden'
  ),
  '/private-dna-analysis': page(
    'How to analyze DNA without uploading your file',
    'Follow a private route through DNA analysis, from opening the file on your device to reading studies and clearing your results.',
    'garden'
  ),
  '/dna-ai': page(
    'How to ask private AI about your DNA',
    'Try questions about a genetic study and compare confidential AI, Hugging Face and local Ollama before choosing how to chat.',
    'moon'
  ),
  '/alternatives/promethease': page(
    'Monadic DNA and Promethease compared',
    'Compare how each service handles a raw DNA file, where the research comes from and how to explore the evidence behind a trait.',
    'library'
  ),
  '/science': page(
    'The science behind a DNA match',
    'See how Monadic DNA uses the GWAS Catalog, why study populations matter and how to read a genetic association in PubMed.',
    'library'
  ),
  '/about': page(
    'About Monadic DNA',
    'Meet the company behind Monadic DNA, inspect the app source code and find out how to report a problem with a study or guide.',
    'mirror'
  ),
  '/press': page(
    'Press room',
    'Find company information, past events, awards and media contacts for Monadic DNA.',
    'library'
  ),
  '/terms': page(
    'Terms of service',
    'Read the terms for using Monadic DNA, including your rights and responsibilities when using the service.',
    'garden'
  ),
  '/lightpaper': page(
    'Archived Monadic DNA lightpaper',
    'An early proposal for community research pools and genetic data sharing.',
    'library',
    true
  ),
  '/23andwedao': page(
    '23andWE DAO campaign archive',
    'The original community proposal for a bid to protect 23andMe data.',
    'mirror',
    true
  ),
};

export type PagePath = keyof typeof pages;
export const paths = Object.keys(pages) as PagePath[];
export const indexedPaths = paths.filter((path) => !pages[path].archived);
export const shareSlug = (path: PagePath) => path.slice(1).replaceAll('/', '-') || 'home';
