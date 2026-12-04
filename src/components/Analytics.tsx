"use client";
import { useEffect } from 'react';
import Script from 'next/script';
import { PLAUSIBLE_SCRIPT_URL, regionForPhone, trackEvent } from '../lib/analytics';

const PLAUSIBLE_INIT = `window.plausible=window.plausible||function(){(plausible.q=plausible.q||[]).push(arguments)},plausible.init=plausible.init||function(i){plausible.o=i||{}};plausible.init();`;

/**
 * Kävijälaskuri ja yhteydenottojen seuranta.
 * Soittolinkin painallus kirjataan tapahtumana "Soitto" (ominaisuus "alue"),
 * sähköpostilinkki tapahtumana "Sähköposti". Mitään henkilötietoa ei lähetetä.
 */
const Analytics = () => {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const link = target.closest('a[href^="tel:"], a[href^="mailto:"]');
      if (!link) return;
      const href = link.getAttribute('href') ?? '';
      if (href.startsWith('tel:')) {
        trackEvent('Soitto', { alue: regionForPhone(href) });
      } else {
        trackEvent('Sähköposti');
      }
    };
    document.addEventListener('click', onClick, { capture: true });
    return () => document.removeEventListener('click', onClick, { capture: true });
  }, []);

  if (!PLAUSIBLE_SCRIPT_URL) return null;

  return (
    <>
      <Script id="plausible-init" strategy="afterInteractive">{PLAUSIBLE_INIT}</Script>
      <Script id="plausible-script" strategy="afterInteractive" src={PLAUSIBLE_SCRIPT_URL} />
    </>
  );
};

export default Analytics;
