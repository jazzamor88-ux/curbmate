import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'CurbMate Canada',
  description: 'Bookings and helper intake for CurbMate Canada.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-CA">
      <body>{children}</body>
    </html>
  );
}
