import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { OfflineBanner } from '@/components/ui';
import { SkipLink } from '@/components/layout';
import { ServiceWorkerRegistration } from '@/components/pwa/ServiceWorkerRegistration';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
  preload: true,
});

export const metadata: Metadata = {
  title: 'VTC Sénégal - Réservation',
  description: 'Application de réservation VTC au Sénégal. Réservez votre course rapidement et facilement.',
  manifest: '/manifest.json',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'VTC Sénégal',
  },
  themeColor: '#10b981',
  icons: {
    icon: [
      { url: '/favicon.ico' },
      { url: '/icons/icon-192x192.png', sizes: '192x192', type: 'image/png' },
      { url: '/icons/icon-512x512.png', sizes: '512x512', type: 'image/png' },
    ],
    apple: '/icons/apple-touch-icon.png',
  },
  openGraph: {
    type: 'website',
    title: 'VTC Sénégal - Réservation',
    description: 'Application de réservation VTC au Sénégal. Réservez votre course rapidement et facilement.',
    url: 'https://vtc-senegal.com',
    siteName: 'VTC Sénégal',
    images: [
      {
        url: '/logo.svg',
        width: 1200,
        height: 630,
        alt: 'VTC Sénégal',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'VTC Sénégal - Réservation',
    description: 'Application de réservation VTC au Sénégal. Réservez votre course rapidement et facilement.',
    images: ['/logo.svg'],
  },
  other: {
    'mobile-web-app-capable': 'yes',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: '#10b981',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" className={inter.variable}>
      <body className={inter.className}>
        <ServiceWorkerRegistration />
        <SkipLink />
        <OfflineBanner />
        <main id="main-content" tabIndex={-1}>
          {children}
        </main>
      </body>
    </html>
  );
}
