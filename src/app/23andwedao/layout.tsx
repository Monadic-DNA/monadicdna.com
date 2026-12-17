import { metadataFor } from '@/lib/site-metadata';
import AndWeDAOFooter from '@/components/23andwedao-footer';
import GoogleAnalytics from '@/components/GoogleAnalytics';
import { Inter, Unbounded } from 'next/font/google';

const unbounded = Unbounded({
  variable: '--font-unbounded',
  subsets: ['latin'],
});

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
});

export const metadata = metadataFor('/23andwedao');

export default function AndWeDAOLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className={`${unbounded.variable} ${inter.variable} antialiased`}>
      <GoogleAnalytics />
      {children}
      <AndWeDAOFooter />
    </div>
  );
}
