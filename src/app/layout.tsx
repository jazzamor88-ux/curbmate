import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://curbmatecanada.ca'),
  title: 'CurbMate Canada',
  description: 'Bookings and helper intake for CurbMate Canada.',
  openGraph: {
    title: 'CurbMate Canada',
    description: 'Reliable curbside help across Canada.',
    images: [{ url: '/images/curbmate-canada-logo.png', width: 1200, height: 400, alt: 'CurbMate Canada logo' }],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-CA">
      <body>{children}</body>
    </html>
  );
}
