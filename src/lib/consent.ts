export interface ConsentPrefs {
  analytics: boolean;
  marketing: boolean;
}

/** Selaintapahtuma, joka lähetetään aina, kun kävijä tallentaa evästevalintansa. */
export const CONSENT_EVENT = 'famula:consent';

/** Kävijän tallentama evästevalinta, tai null jos hän ei ole vielä valinnut. */
export function readConsent(): ConsentPrefs | null {
  try {
    if (localStorage.getItem('cookieConsent') === null) return null;
    const parsed: unknown = JSON.parse(localStorage.getItem('cookiePreferences') ?? '{}');
    const prefs = (parsed ?? {}) as Partial<ConsentPrefs>;
    return { analytics: prefs.analytics === true, marketing: prefs.marketing === true };
  } catch {
    return null;
  }
}

export function saveConsent(prefs: ConsentPrefs) {
  localStorage.setItem('cookieConsent', 'true');
  localStorage.setItem('cookiePreferences', JSON.stringify(prefs));
  window.dispatchEvent(new CustomEvent<ConsentPrefs>(CONSENT_EVENT, { detail: prefs }));
}
