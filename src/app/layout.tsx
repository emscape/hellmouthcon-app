import type { Metadata } from 'next';
import { Cinzel, Inter } from 'next/font/google';
import './globals.css';
import 'leaflet/dist/leaflet.css';
import SiteHeader from '@/components/layout/SiteHeader';
import SiteFooter from '@/components/layout/SiteFooter';

const cinzel = Cinzel({
  variable: '--font-display',
  subsets: ['latin'],
  display: 'swap',
});

const inter = Inter({
  variable: '--font-body',
  subsets: ['latin'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'HellmouthCon 2027',
  description:
    'HellmouthCon 2027 — A Buffy the Vampire Slayer fan convention at Torrance High School, June 12–13, 2027.',
  icons: { icon: '/favicon.svg' },
  openGraph: {
    title: 'HellmouthCon 2027',
    description:
      'A Buffy the Vampire Slayer fan convention at Sunnydale High, June 12–13, 2027.',
    siteName: 'HellmouthCon 2027',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${cinzel.variable} ${inter.variable}`}>
      <body className="min-h-screen flex flex-col antialiased">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
