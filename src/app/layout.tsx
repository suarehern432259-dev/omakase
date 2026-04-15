import type { Metadata, Viewport } from 'next';
import { Fraunces, Inter, JetBrains_Mono, Caveat } from 'next/font/google';
import Script from 'next/script';
import './globals.css';

const display = Fraunces({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-display',
  display: 'swap',
});

const body = Inter({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-body',
  display: 'swap',
});

const mono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-mono',
  display: 'swap',
});

const hand = Caveat({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-hand',
  display: 'swap',
});

// Note: for Japanese (kanji / hiragana) we rely on the system JP mincho
// stack (Hiragino Mincho ProN on iOS/macOS, Yu Mincho on Windows). This
// avoids the 200+ KB weight of Noto Serif JP and still renders beautifully
// inside Telegram mobile clients — where most users will open the app.

export const metadata: Metadata = {
  title: 'OMAKASE · 任せ — Hiro Larsen, Copenhagen',
  description:
    'Eight seats. One season. A closed supper club in Nørrebro. Booking via Telegram Mini App.',
  applicationName: 'OMAKASE',
  authors: [{ name: 'RUMINŌ Studio', url: 'https://rumino-v3.vercel.app' }],
  openGraph: {
    title: 'OMAKASE · 任せ',
    description: 'Eight seats. One season. One table. Booking via Telegram.',
    type: 'website',
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#F4EFE3' },
    { media: '(prefers-color-scheme: dark)', color: '#17181C' },
  ],
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: 'cover',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable} ${mono.variable} ${hand.variable}`}
      suppressHydrationWarning
    >
      <body className="grain">
        <Script
          src="https://telegram.org/js/telegram-web-app.js"
          strategy="beforeInteractive"
        />
        {children}
      </body>
    </html>
  );
}
