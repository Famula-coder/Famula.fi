import { ExternalLink, Heart, Phone } from 'lucide-react';
import PricingPackagesList from '../PricingPackages';
import { visibleRegions } from '../../data/regions';
import { GENERAL_PHONE, toTelHref } from '../../lib/phone';
import RegionSelect from './RegionSelect';

const regionOptions = visibleRegions.map((region) => ({ href: `/${region.id}/`, name: region.name }));

/** Esimerkkipaketit, hintahuomautus ja yhteydenottokehote. */
const HomeExamples = () => (
  <section style={{ background: 'var(--color-light-gray)', padding: '5rem 0' }}>
    <div className="container" style={{ maxWidth: '820px' }}>
      <div style={{ textAlign: 'center', maxWidth: '620px', margin: '0 auto 3rem' }}>
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: '0.45rem',
          padding: '0.5rem 1.1rem', background: 'rgba(230,190,186,0.15)',
          borderRadius: '50px', fontWeight: '600', fontSize: '0.9rem',
          color: 'var(--color-primary)', marginBottom: '1rem',
        }}>
          <Heart size={14} /> Räätälöityä juuri sinulle
        </div>
        <h2 style={{ color: 'var(--color-primary)', marginBottom: '0.75rem', wordBreak: 'break-word', hyphens: 'auto' }}>
          Räätälöimme palvelun juuri teidän tarpeisiinne
        </h2>
        <p style={{ color: '#475569', fontSize: '1.05rem', lineHeight: '1.7' }}>
          Meillä ei ole valmiita &ldquo;liukuhihnapaketteja&rdquo;. Jokainen ihminen ja tilanne on erilainen, joten palvelun sisältö ja tunnit räätälöidään aina tismalleen sinun toiveidesi mukaan. Tässä kolme esimerkkiä siitä, millaisia apukokonaisuuksia asiakkaamme ovat itselleen koonneet — jokaiseen niistä kuuluu aina sama, tuttu hoitaja.
        </p>
      </div>

      <PricingPackagesList />

      <p style={{ textAlign: 'center', color: '#475569', fontSize: '0.95rem', marginTop: '2rem' }}>
        Sosiaalihuollon asiakkaille perushinta on <strong>42,50 € (alv 0 %)</strong>. Yksityisasiakkaana voit hyödyntää kotitalousvähennyksen —{' '}
        <a
          href="https://www.vero.fi/henkiloasiakkaat/vahennykset/kotitalousvahennys/"
          target="_blank"
          rel="noopener noreferrer"
          style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem', color: 'var(--color-primary)', fontWeight: '600', textDecoration: 'none' }}
        >
          <ExternalLink size={14} /> lue lisää →
        </a>
      </p>

      <div style={{
        marginTop: '3.5rem',
        background: 'linear-gradient(135deg, var(--color-primary) 0%, #0f3a52 100%)',
        borderRadius: '24px',
        padding: '3rem 2.5rem',
        textAlign: 'center',
        color: 'white',
      }}>
        <div style={{ fontSize: '2rem', marginBottom: '0.75rem' }} aria-hidden="true">❤️</div>
        <h3 style={{ color: 'white', marginBottom: '0.75rem', fontSize: '1.5rem' }}>
          Miten voisimme auttaa juuri sinua?
        </h3>
        <p style={{ color: 'rgba(255,255,255,0.85)', fontSize: '1.05rem', lineHeight: '1.7', maxWidth: '520px', margin: '0 auto 2rem' }}>
          Valitse alueesi alta tai soita suoraan meille. Tulemme mielellämme ilmaiselle tutustumiskäynnille keskustelemaan tarpeistanne – täysin sitoumuksetta.
        </p>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <RegionSelect options={regionOptions} />
          <a href={toTelHref(GENERAL_PHONE)} style={{
            display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
            padding: '0.875rem 1.75rem', borderRadius: '50px',
            border: '2px solid rgba(255,255,255,0.35)', color: 'white',
            textDecoration: 'none', fontWeight: '600', fontSize: '1rem',
          }}>
            <Phone size={18} /> {GENERAL_PHONE}
          </a>
        </div>
      </div>
    </div>
  </section>
);

export default HomeExamples;
