import type { Metadata } from "next";
import { Inter, Caveat } from "next/font/google";
import "../index.css";
import "../App.css";
import "./globals.css";
import Link from 'next/link';
import { Heart } from 'lucide-react';

import Navbar from '../components/Navbar';
import CookieBanner from '../components/CookieBanner';
import Analytics from '../components/Analytics';
import MobileCtaBar from '../components/MobileCtaBar';
import { cities } from '../data/cities';
import { visibleRegions } from '../data/regions';

const footerCities = cities.filter((city) => visibleRegions.some((region) => region.id === city.regionId));

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
  weight: ["600"],
  // Käytössä vain koristeteksteissä (alatunnisteen logo, allekirjoitukset): ei esiladata,
  // jotta aluesivujen pääteksti piirtyy nopeammin.
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL('https://famula.fi'),
  title: "Famula | Kiireetöntä kotipalvelua ja hoivaa ikäihmisille",
  description: "Famulan kotipalvelu tarjoaa luotettavaa, kiireetöntä ja lämminhenkistä apua arkeen. Aina sama, tuttu hoitaja kotiisi.",
};

/** Merkitsee jo tehdyn evästevalinnan ennen ensimmäistä piirtoa, jotta banneri voidaan piirtää suoraan HTML:stä ilman välähdystä. */
const CONSENT_FLAG = "try{if(localStorage.getItem('cookieConsent')!==null)document.documentElement.setAttribute('data-consent','')}catch(e){}";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fi" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: CONSENT_FLAG }} />
      </head>
      <body className={`${inter.variable} ${caveat.variable} antialiased`}>
        <div className="app">
          <Navbar />
          <CookieBanner />
          <Analytics />
          <main className="main-content">
            {children}
          </main>
          <footer className="text-center" style={{ backgroundColor: 'var(--color-secondary-dark)', padding: '3rem', color: 'white', marginTop: 'auto' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', marginBottom: '2rem' }}>
              <Heart size={22} color="white" fill="white" />
              <span style={{ fontFamily: 'var(--font-caveat)', fontSize: '1.75rem', color: 'white' }}>Famula</span>
            </div>

            <div style={{ display: 'flex', justifyContent: 'center', gap: '0.25rem 2rem', marginBottom: '0.75rem', flexWrap: 'wrap' }}>
              <Link href="/keski-suomi/" style={{ display: 'inline-block', padding: '0.4rem 0', color: 'white', textDecoration: 'none' }}>Kotipalvelu Keski-Suomi</Link>
              <Link href="/pohjois-savo/" style={{ display: 'inline-block', padding: '0.4rem 0', color: 'white', textDecoration: 'none' }}>Kotipalvelu Pohjois-Savo</Link>
              <Link href="/oulu/" style={{ display: 'inline-block', padding: '0.4rem 0', color: 'white', textDecoration: 'none' }}>Kotipalvelu Oulu</Link>
              <Link href="/etela-karjala/" style={{ display: 'inline-block', padding: '0.4rem 0', color: 'white', textDecoration: 'none' }}>Kotipalvelu Etelä-Karjala</Link>
              {/* <Link href="/uusimaa/" style={{ color: 'white', textDecoration: 'none' }}>Uusimaa</Link> */}
              {/* Uusimaa piilotettu toistaiseksi - hidden: true regions.ts tiedostossa */}
            </div>

            <div style={{ display: 'flex', justifyContent: 'center', gap: '0.25rem 1.5rem', marginBottom: '2rem', flexWrap: 'wrap', fontSize: '0.95rem' }}>
              {footerCities.map((city) => (
                <Link key={city.id} href={`/${city.regionId}/${city.id}/`} style={{ display: 'inline-block', padding: '0.5rem 0', color: 'white', textDecoration: 'none' }}>
                  Kotipalvelu {city.name}
                </Link>
              ))}
            </div>

            <div style={{
              display: 'flex',
              justifyContent: 'center',
              gap: '1.5rem',
              flexWrap: 'wrap',
              marginBottom: '2rem',
              paddingTop: '1.5rem',
              borderTop: '1px solid rgba(255,255,255,0.15)',
              fontSize: '0.875rem',
            }}>
              <a href="https://famula-asiakirjahallinta--famula-asiakirjahallinta.europe-west4.hosted.app/p/pub_doc-1777552123067-h23awcnzj" target="_blank" rel="noopener noreferrer" style={{ color: 'white', textDecoration: 'none' }}>
                Tietosuojaseloste
              </a>
              <span style={{ color: 'white' }}>·</span>
              <a href="https://famula-asiakirjahallinta--famula-asiakirjahallinta.europe-west4.hosted.app/p/pub_doc-1777552123074-wga67vw2o" target="_blank" rel="noopener noreferrer" style={{ color: 'white', textDecoration: 'none' }}>
                Tietosuojaseloste sosiaalihuollon asiakkaille
              </a>
              <span style={{ color: 'white' }}>·</span>
              <a href="https://www.facebook.com/Famula.fi/" target="_blank" rel="noopener noreferrer" style={{ color: 'white', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '4px' }}>
                Facebook
              </a>
              <span style={{ color: 'white' }}>·</span>
              <a href="https://www.instagram.com/famula.fi/" target="_blank" rel="noopener noreferrer" style={{ color: 'white', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '4px' }}>
                Instagram
              </a>
            </div>

            <p style={{ color: 'white', fontSize: '0.85rem', margin: '0 0 0.5rem' }}>
              Soteriin rekisteröity palveluntuottaja (Lupa- ja valvontavirasto) · Alalla vuodesta 2022
            </p>
            <p style={{ color: 'white', fontSize: '0.85rem', margin: 0 }}>
              &copy; {new Date().getFullYear()} Famula Oy. Kaikki oikeudet pidätetään.
            </p>
          </footer>
          <MobileCtaBar />
        </div>
      </body>
    </html>
  );
}
