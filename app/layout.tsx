import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  title: 'Next.js Static Export — GarraCode Test',
  description: 'Static export test project for GarraCode Cloud'
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="id">
      <body style={{ fontFamily: 'system-ui, sans-serif', margin: 0, background: '#0b0e14', color: '#f1f5f9' }}>
        {children}
      </body>
    </html>
  );
}
