import Footer from '@/components/footer';
import LandingHeader from '@/components/landing-header';
import '../landing.css';
import { Inter, Unbounded } from 'next/font/google';

const unbounded = Unbounded({
  variable: '--font-unbounded',
  subsets: ['latin'],
});

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
});

export default function MainLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className={`${unbounded.variable} ${inter.variable} landing antialiased`}>
      <LandingHeader />
      {children}
      <Footer />
    </div>
  );
}
