import type { Metadata, Viewport } from 'next';
import { Cinzel, Cinzel_Decorative, JetBrains_Mono, Caveat, Covered_By_Your_Grace } from 'next/font/google';
import './globals.css';

const cinzel = Cinzel({
  subsets: ['latin'],
  weight: ['700', '900'],
  variable: '--font-cinzel',
  display: 'swap',
});

const cinzelDecorative = Cinzel_Decorative({
  subsets: ['latin'],
  weight: ['700', '900'],
  variable: '--font-cinzel-decorative',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

const caveat = Caveat({
  subsets: ['latin'],
  weight: ['600', '700'],
  variable: '--font-caveat',
  display: 'swap',
});

const coveredByYourGrace = Covered_By_Your_Grace({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-joyce-brush',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://atharvawani.com'),
  title: 'Atharva Wani — AI Engineer & Full-Stack Builder',
  description: 'Atmospheric cinematic portfolio of Atharva Wani: AI Engineer, ML Practitioner, and Full-Stack Builder.',
  keywords: ['Atharva Wani', 'AI Engineer', 'Machine Learning', 'Full-Stack Developer', 'Portfolio'],
  authors: [{ name: 'Atharva Wani' }],
  openGraph: {
    title: 'Atharva Wani — Portfolio',
    description: 'Building intelligent systems that solve real problems.',
    url: 'https://atharvawani.com',
    siteName: 'Atharva Wani Portfolio',
    type: 'website',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Atharva Wani — AI Engineer & Full-Stack Builder',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Atharva Wani — AI Engineer & Full-Stack Builder',
    description: 'Building intelligent systems that solve real problems.',
    images: ['/og-image.jpg'],
  },
};

export const viewport: Viewport = {
  themeColor: '#070709',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${cinzel.variable} ${cinzelDecorative.variable} ${jetbrainsMono.variable} ${caveat.variable} ${coveredByYourGrace.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}

