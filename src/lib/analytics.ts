import { visibleRegions } from '../data/regions';

/**
 * Plausible-kävijälaskurin sivustokohtainen skriptiosoite, muotoa https://plausible.io/js/pa-XXXXX.js.
 * Löytyy Plausiblen asetuksista (Site Installation). Osoite ei ole salainen.
 * Tyhjä merkkijono = laskuri pois päältä.
 */
export const PLAUSIBLE_SCRIPT_URL = 'https://plausible.io/js/pa-ZW0bZ2XtxXsRTCqvl1Mc1.js';

/** Plausible laskee kävijät ilman evästeitä eikä tallenna IP-osoitteita. Tapahtumiin ei lähetetä henkilötietoja. */
type EventProps = Record<string, string>;

type PlausibleFn = ((event: string, options?: { props?: EventProps }) => void) & {
  q?: unknown[];
  o?: Record<string, unknown>;
  init?: (options?: Record<string, unknown>) => void;
};

declare global {
  interface Window {
    plausible?: PlausibleFn;
  }
}

export function trackEvent(name: string, props?: EventProps) {
  if (typeof window === 'undefined' || typeof window.plausible !== 'function') return;
  window.plausible(name, props ? { props } : undefined);
}

const digits = (value: string) => value.replace(/\D/g, '');

/**
 * Soittotapahtuman nimi puhelinnumeron perusteella, esim. "Soitto Oulu". Muut numerot = "Soitto yleinen".
 * Alue on tapahtuman nimessä, koska Plausiblen omat ominaisuudet (custom properties) vaativat Business-tilauksen.
 */
export function callEventName(href: string): string {
  const number = digits(href);
  const region = visibleRegions.find((r) => digits(r.phone) === number);
  return `Soitto ${region ? region.name : 'yleinen'}`;
}
