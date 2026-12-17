import Footer from "@/components/footer";
import GoogleAnalytics from "@/components/GoogleAnalytics";
import StructuredData from "@/components/StructuredData";
import NavPill from "@/components/nav-pill";
import NavbarDesktop from "@/components/navbar-desktop";
import NavbarMobile from "@/components/navbar-mobile";
import { Inter, Unbounded } from "next/font/google";

const unbounded = Unbounded({
  variable: "--font-unbounded",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export { siteMetadata as generateMetadata } from "@/lib/site-metadata";

export default function MainLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className={`${unbounded.variable} ${inter.variable} antialiased`}>
      <GoogleAnalytics />
      <StructuredData />
      <NavbarMobile />
      <NavbarDesktop />
      <NavPill />
      {children}
      <Footer />
    </div>
  );
}
