import type { Metadata } from 'next';
import { Fraunces, Hanken_Grotesk } from 'next/font/google';
import { AppProviders } from '@/components/providers/app-providers';
import './globals.css';

const fraunces = Fraunces({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-fraunces',
  display: 'swap',
});

const hankenGrotesk = Hanken_Grotesk({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-hanken',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'VenueVista: Event & Wedding Venues in India',
    template: '%s | VenueVista',
  },
  description:
    'Browse, compare and enquire about wedding and event venues across India, from heritage palaces to beach resorts, with prices per plate.',
  openGraph: {
    title: 'VenueVista: Event & Wedding Venues in India',
    description:
      'Browse, compare and enquire about wedding and event venues across India, from heritage palaces to beach resorts, with prices per plate.',
    type: 'website',
    locale: 'en_IN',
    siteName: 'VenueVista',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${fraunces.variable} ${hankenGrotesk.variable}`}
    >
      <body className="min-h-screen bg-paper text-ink antialiased selection:bg-forest selection:text-paper">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-forest focus:px-5 focus:py-2.5 focus:text-sm focus:font-medium focus:text-paper focus:outline-2 focus:outline-offset-2 focus:outline-forest"
        >
          Skip to content
        </a>
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}