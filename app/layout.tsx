import type { Metadata } from 'next';
import { Barlow_Condensed, Instrument_Sans, Source_Code_Pro } from 'next/font/google';
import './globals.css';
import { FilmGrainOverlay } from '@/components/BrandMark';
import { MotionProvider } from '@/components/MotionProvider';
import { getSiteUrl } from '@/lib/siteUrl';

const barlowCondensed = Barlow_Condensed({
  subsets: ['latin'],
  weight: ['600', '700'],
  variable: '--font-barlow-condensed',
  display: 'swap',
});

const instrumentSans = Instrument_Sans({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-instrument-sans',
  display: 'swap',
});

const sourceCodePro = Source_Code_Pro({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-source-code-pro',
  display: 'swap',
});

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  title: "D'Code Gurukul — Ancient Discipline Meets Modern Engineering",
  description:
    'Ancient discipline meets modern engineering craft. Mastery-driven cohorts in Web Development, Data Science, and AI/ML.',
  metadataBase: siteUrl ? new URL(siteUrl) : undefined,
  alternates: {
    canonical: '/',
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteUrl ? `${siteUrl}/` : undefined,
    title: "D'Code Gurukul — Ancient Discipline Meets Modern Engineering",
    description:
      'Ancient discipline meets modern engineering craft. Mastery-driven cohorts in Web Development, Data Science, and AI/ML.',
    siteName: "D'Code Gurukul",
  },
  twitter: {
    card: 'summary_large_image',
    title: "D'Code Gurukul — Ancient Discipline Meets Modern Engineering",
    description:
      'Ancient discipline meets modern engineering craft. Mastery-driven cohorts in Web Development, Data Science, and AI/ML.',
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
      className={`${barlowCondensed.variable} ${instrumentSans.variable} ${sourceCodePro.variable} scroll-smooth`}
    >
      <body className="bg-surface text-on-surface font-body antialiased selection:bg-primary selection:text-text-inverse overflow-x-clip">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:bg-primary focus:text-text-inverse focus:px-4 focus:py-2 focus:rounded-sm focus:border focus:border-border-muted focus:font-label focus:text-label-lg"
        >
          Skip to main content
        </a>
        <FilmGrainOverlay />
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
