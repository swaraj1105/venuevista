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
    default: 'VenueVista — Curated Event & Wedding Venues',
    template: '%s | VenueVista',
  },
  description:
    'Discover, compare, and enquire about curated heritage palaces, coastal estates, and intimate celebration venues across India.',
  openGraph: {
    title: 'VenueVista — Curated Event & Wedding Venues',
    description:
      'Discover, compare, and enquire about curated heritage palaces, coastal estates, and intimate celebration venues across India.',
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