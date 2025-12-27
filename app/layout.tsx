import type { Metadata } from 'next';
import { ReactNode } from 'react';
import SiteLayoutClient from '@/components/SiteLayoutClient';
import { baseMetadata } from '@/lib/metadata';
import 'bootstrap/dist/css/bootstrap.min.css';
import './globals.css';

export const metadata: Metadata = baseMetadata;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <SiteLayoutClient>{children}</SiteLayoutClient>
      </body>
    </html>
  );
}
