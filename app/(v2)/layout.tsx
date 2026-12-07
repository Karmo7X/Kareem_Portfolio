import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { LANG_SWITCH_SCRIPT } from '@/lib/langSwitchScript';
import { ME } from '@/lib/v2/data';
import { v2FontVars } from '../fonts-v2';
import './v2.css';

const title = `${ME.name} — ${ME.role}`;
const description =
  'Frontend developer with 3+ years building production React, Next.js and TypeScript products — marketplaces, multi-tenant SaaS, dashboards and RTL-ready multilingual sites.';

export const metadata: Metadata = {
  title,
  description,
  keywords: ['Kareem Azam', 'Frontend Developer', 'React', 'Next.js', 'TypeScript', 'RTL', 'Arabic', 'i18n', 'Egypt'],
  authors: [{ name: ME.name, url: ME.github }],
  alternates: { canonical: '/', languages: { en: '/', ar: '/ar', 'x-default': '/' } },
  openGraph: { title, description, type: 'profile', locale: 'en_US', alternateLocale: ['ar_AR'] },
  twitter: { card: 'summary', title, description },
};

export const viewport: Viewport = { themeColor: '#030b17', colorScheme: 'dark' };

/** Root layout for the v2 design (/): dark, glass, 3D. The original design lives at /v1 and /ar. */
export default function V2Layout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    // The language-switch script may add data-switch before hydration.
    <html lang="en" dir="ltr" className={`v2 ${v2FontVars}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: LANG_SWITCH_SCRIPT }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
