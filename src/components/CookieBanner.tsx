"use client";

import { useState, useEffect } from 'react';
import './CookieBanner.css';
import { saveConsent } from '../lib/consent';

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

const CookieBanner = () => {
  // Banneri on mukana staattisessa HTML:ssä, jotta se piirtyy heti. Jos valinta on jo tehty,
  // layoutin skripti on piilottanut sen CSS:llä ennen piirtoa, ja tila päivitetään alla.
  const [isVisible, setIsVisible] = useState(true);
  const [showSettings, setShowSettings] = useState(false);
  // Oletuksena false: GDPR:n mukaan valmiiksi ruksattu ruutu ei ole pätevä suostumus (Planet49).
  const [analyticsConsent, setAnalyticsConsent] = useState(false);
  const [marketingConsent, setMarketingConsent] = useState(false);

  useEffect(() => {
    // Suoritetaan tarkoituksella effektissä (ei lazy-initointina), koska sivu on
    // staattisesti buildattu (output: 'export') - build-aikana ei ole localStoragea,
    // joten palvelimen ja selaimen ensimmäisen renderöinnin pitää täsmätä (banneri näkyvissä).
    // Todellinen tila luetaan vasta hydratoinnin jälkeen.
    const consent = localStorage.getItem('cookieConsent');
    if (consent !== null) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- katso yllä oleva selitys
      setIsVisible(false);
      // Load previous preferences if they exist (stored as JSON)
      const prefs = localStorage.getItem('cookiePreferences');
      if (prefs) {
        try {
          const parsed = JSON.parse(prefs);
          setAnalyticsConsent(parsed.analytics === true);
          setMarketingConsent(parsed.marketing === true);
        } catch {
          // ignore parsing error
        }
      }
    }

    // Listen for custom event to reopen banner
    const handleReopen = () => {
      document.documentElement.removeAttribute('data-consent');
      setIsVisible(true);
      setShowSettings(false);
    };
    window.addEventListener('openCookieBanner', handleReopen);
    return () => window.removeEventListener('openCookieBanner', handleReopen);
  }, []);

  const updateGtagConsent = (analytics: boolean, marketing: boolean) => {
    if (typeof window !== 'undefined') {
      window.gtag?.('consent', 'update', {
        'ad_storage': marketing ? 'granted' : 'denied',
        'ad_user_data': marketing ? 'granted' : 'denied',
        'ad_personalization': marketing ? 'granted' : 'denied',
        'analytics_storage': analytics ? 'granted' : 'denied'
      });
    }
  };

  const savePreferences = (analytics: boolean, marketing: boolean) => {
    saveConsent({ analytics, marketing });
    document.documentElement.setAttribute('data-consent', '');
    updateGtagConsent(analytics, marketing);
    setIsVisible(false);
    setShowSettings(false);
  };

  const handleAcceptAll = () => savePreferences(true, true);
  const handleDeclineAll = () => savePreferences(false, false);
  const handleSaveSettings = () => savePreferences(analyticsConsent, marketingConsent);

  if (!isVisible) return null;

  return (
    <div className="cookie-banner-overlay">
      <div className="cookie-banner">
        {!showSettings ? (
          <>
            <div className="cookie-banner-content">
              <h4>Käytämme evästeitä</h4>
              <p>
                Tämä sivusto käyttää evästeitä käyttökokemuksen parantamiseen, analytiikkaan ja markkinointiin. 
                Voit hyväksyä kaikki evästeet tai muokata asetuksia. Lue lisää{' '}
                <a 
                  href="https://famula-asiakirjahallinta--famula-asiakirjahallinta.europe-west4.hosted.app/p/pub_doc-1777552123067-h23awcnzj" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="cookie-link"
                >
                  tietosuojaselosteestamme
                </a>.
              </p>
            </div>
            <div className="cookie-banner-actions">
              <button className="btn btn-outline" onClick={handleDeclineAll} style={{ backgroundColor: 'white' }}>Vain välttämättömät</button>
              <button className="btn btn-outline" onClick={() => setShowSettings(true)} style={{ backgroundColor: 'white' }}>Asetukset</button>
              <button className="btn btn-primary" onClick={handleAcceptAll}>Hyväksy kaikki</button>
            </div>
          </>
        ) : (
          <div className="cookie-settings">
            <h4>Evästeasetukset</h4>
            <p className="settings-desc">Hallitse suostumuksiasi eri evästekategorioille.</p>
            
            <div className="cookie-option">
              <div className="cookie-option-info">
                <strong>Välttämättömät evästeet</strong>
                <p>Mahdollistavat sivuston perustoiminnot. Näitä ei voi poistaa käytöstä.</p>
              </div>
              <div className="toggle-switch">
                <input type="checkbox" checked disabled />
                <span className="slider disabled"></span>
              </div>
            </div>

            <div className="cookie-option">
              <div className="cookie-option-info">
                <strong>Analytiikka</strong>
                <p>Auttavat meitä ymmärtämään miten kävijät käyttävät sivustoa (esim. Google Analytics).</p>
              </div>
              <label className="toggle-switch">
                <input type="checkbox" checked={analyticsConsent} onChange={(e) => setAnalyticsConsent(e.target.checked)} />
                <span className="slider"></span>
              </label>
            </div>

            <div className="cookie-option">
              <div className="cookie-option-info">
                <strong>Markkinointi</strong>
                <p>Käytetään mainonnan kohdentamiseen ja tehokkuuden mittaamiseen (esim. Google Ads).</p>
              </div>
              <label className="toggle-switch">
                <input type="checkbox" checked={marketingConsent} onChange={(e) => setMarketingConsent(e.target.checked)} />
                <span className="slider"></span>
              </label>
            </div>

            <div className="cookie-banner-actions" style={{ marginTop: '1.5rem', justifyContent: 'flex-end' }}>
              <button className="btn btn-outline" onClick={() => setShowSettings(false)} style={{ backgroundColor: 'white' }}>Takaisin</button>
              <button className="btn btn-primary" onClick={handleSaveSettings}>Tallenna asetukset</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CookieBanner;
