import type { Metadata } from 'next';
import Link from 'next/link';
import { Hind, JetBrains_Mono, Silkscreen } from 'next/font/google';
import './globals.css';
import './aero.css';
import './project.css';
import './eggs.css';
import { Navigation } from '@/components/Navigation';
import { EasterEggsLoader } from '@/components/EasterEggsLoader';
import { AeroScene } from '@/components/aero/AeroScene';
import { Landscape } from '@/components/aero/Landscape';
import { PGP_FINGERPRINT } from '@/lib/site';

const hind = Hind({
  variable: '--font-hind',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
});

const jetbrains = JetBrains_Mono({
  variable: '--font-jetbrains',
  subsets: ['latin'],
  weight: ['400', '500'],
});

const silkscreen = Silkscreen({
  variable: '--font-silkscreen',
  subsets: ['latin'],
  weight: '400',
});

export const metadata: Metadata = {
  title: 'Francisco Nogueira',
  description:
    'Software lead at blueOASIS, building Hydrotwin: the data platform behind underwater acoustic monitoring.',
};

// Runs before paint so the saved or system theme applies without a flash.
const themeScript = `(function(){try{var t=localStorage.getItem('theme');if(!t){t=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}document.documentElement.dataset.theme=t}catch(e){}})();`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${hind.variable} ${jetbrains.variable} ${silkscreen.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <AeroScene />
        <EasterEggsLoader />
        <Navigation />
        <main className="wrap page">{children}</main>
        <footer className="footer">
          <div className="wrap">
            <div>
              <div className="faint">
                © {new Date().getFullYear()} Francisco Nogueira · Lisbon ·{' '}
                <a href="mailto:work@franreno.com">work@franreno.com</a>
              </div>
              <div className="fp" title="PGP fingerprint">PGP {PGP_FINGERPRINT}</div>
              <div className="faint footer-links">
                <Link href="/now">now</Link> · <Link href="/uses">uses</Link>
              </div>
            </div>
            <div className="badges">
              <a className="badge88 a" href="https://nextjs.org" target="_blank" rel="noopener noreferrer">
                BUILT WITH
                <br />
                NEXT.JS
              </a>
              <a className="badge88 g" href="/pgp.asc" download>
                PGP KEY
                <br />
                .ASC
              </a>
              <span className="badge88 k" title="Try it">
                ↑↑↓↓←→←→
                <br />B A
              </span>
            </div>
          </div>
        </footer>
        <Landscape />
      </body>
    </html>
  );
}
