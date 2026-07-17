import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Shivam Roy | AI Engineer',
  description: 'Cinematic portfolio experience with premium cyberpunk sections.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
