import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  title: 'Karsa Ruang Studio — Arsitektur Tropis Modern & Konstruksi Modular',
  description: 'Firma arsitektur kontemporer Indonesia dengan estimasi desain real-time.'
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="id">
      <body style={{ fontFamily: 'system-ui, -apple-system, sans-serif', margin: 0, background: '#111110', color: '#f5f2eb' }}>
        {children}
      </body>
    </html>
  );
}
