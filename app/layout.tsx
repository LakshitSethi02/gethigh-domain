import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://gethigh.in'),
  title: 'gethigh.in',
  alternates: { canonical: '/' },
  openGraph: {
    title: 'gethigh.in',
    url: 'https://gethigh.in',
    siteName: 'gethigh.in',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'gethigh.in',
  },
};

export const viewport: Viewport = {
  themeColor: '#0b0b0e',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
