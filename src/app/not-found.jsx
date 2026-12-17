import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-[#fff8ef] text-[#28193d] p-6 text-center">
      <h1 className="text-4xl font-bold">We couldn’t find this page.</h1>
      <p className="mt-6 text-lg">
        <Link className="underline" href="/">
          Visit Monadic DNA
        </Link>{' '}
        or{' '}
        <Link className="underline" href="/guide">
          find your DNA download guide
        </Link>
        .
      </p>
    </main>
  );
}
