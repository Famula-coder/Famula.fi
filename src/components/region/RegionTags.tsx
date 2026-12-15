"use client";
import { useEffect, useState } from 'react';
import Script from 'next/script';
import type { RegionData } from '../../data/regions';
import { CONSENT_EVENT, readConsent, type ConsentPrefs } from '../../lib/consent';

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

const state = (granted: boolean) => (granted ? 'granted' : 'denied');

const consentInit = (prefs: ConsentPrefs) => `
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('consent', 'default', {
    'ad_storage': '${state(prefs.marketing)}',
    'ad_user_data': '${state(prefs.marketing)}',
    'ad_personalization': '${state(prefs.marketing)}',
    'analytics_storage': '${state(prefs.analytics)}'
  });
  gtag('js', new Date());
`;

/**
 * Alueen Google Ads- ja Tag Manager -tagit sekä Google Adsin konversiot (soitto, sähköposti).
 * Ne ladataan vasta, kun kävijä on hyväksynyt markkinointievästeet, jotta Googlelle ei lähde
 * mitään ennen suostumusta.
 */
const RegionTags = ({ region }: { region: RegionData }) => {
  const [consent, setConsent] = useState<ConsentPrefs | null>(null);

  useEffect(() => {
    // Staattisessa exportissa localStoragea ei ole build-aikana, joten valinta luetaan vasta selaimessa.
    // eslint-disable-next-line react-hooks/set-state-in-effect -- katso yllä
    setConsent(readConsent());
    const onChange = (event: Event) => setConsent((event as CustomEvent<ConsentPrefs>).detail);
    window.addEventListener(CONSENT_EVENT, onChange);
    return () => window.removeEventListener(CONSENT_EVENT, onChange);
  }, []);

  // Konversio Google Adsiin, kun kävijä painaa puhelin- tai sähköpostilinkkiä (vain suostumuksella).
  const conversions = region.googleAdsConversions;
  const marketing = consent?.marketing === true;
  useEffect(() => {
    if (!marketing || !conversions) return;
    const onClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const link = target.closest('a[href^="tel:"], a[href^="mailto:"]');
      if (!link) return;
      const sendTo = link.getAttribute('href')?.startsWith('tel:') ? conversions.call : conversions.email;
      if (sendTo && typeof window.gtag === 'function') {
        window.gtag('event', 'conversion', { send_to: sendTo });
      }
    };
    document.addEventListener('click', onClick, { capture: true });
    return () => document.removeEventListener('click', onClick, { capture: true });
  }, [marketing, conversions]);

  if (!consent?.marketing) return null;
  const init = consentInit(consent);

  return (
    <>
      {region.gtmId && (
        <>
          <Script id={`gtm-init-${region.gtmId}`} strategy="afterInteractive">
            {`${init}
  dataLayer.push({'gtm.start': new Date().getTime(), event: 'gtm.js'});`}
          </Script>
          <Script
            id={`gtm-script-${region.gtmId}`}
            strategy="afterInteractive"
            src={`https://www.googletagmanager.com/gtm.js?id=${region.gtmId}`}
          />
        </>
      )}
      {region.googleAdsId && (
        <>
          <Script id={`gads-init-${region.googleAdsId}`} strategy="afterInteractive">
            {`${init}
  gtag('config', '${region.googleAdsId}');`}
          </Script>
          <Script
            id={`gads-script-${region.googleAdsId}`}
            strategy="afterInteractive"
            src={`https://www.googletagmanager.com/gtag/js?id=${region.googleAdsId}`}
          />
        </>
      )}
    </>
  );
};

export default RegionTags;
