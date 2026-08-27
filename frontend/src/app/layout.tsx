import type { Metadata } from 'next';
import './styles/globals.css';

export const metadata: Metadata = {
  title: 'TRACE - Personal Internet Intelligence',
  description: 'Remember what you\'ve seen. Understand your digital footprint.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
