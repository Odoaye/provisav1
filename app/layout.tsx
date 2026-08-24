import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Provisa Writers Ltd. — Make the work visible.',
  description: 'Structured support for accomplished international professionals.'
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}