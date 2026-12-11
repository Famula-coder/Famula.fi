import Image from 'next/image';
import { Sparkles } from 'lucide-react';
import { services } from '../../data/homeContent';
import ServiceVideoButton from './ServiceVideoButton';

/** Palvelut korteittain. Videot avautuvat vasta painettaessa. */
const HomeServices = () => (
  <section id="palvelut" style={{ background: 'var(--color-light-gray)', padding: '5rem 0' }}>
    <div className="container" style={{ maxWidth: '1060px' }}>
      <div style={{ textAlign: 'center', maxWidth: '640px', margin: '0 auto 3.5rem' }}>
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: '0.45rem',
          padding: '0.5rem 1.1rem', background: 'rgba(155,194,166,0.15)',
          borderRadius: '50px', fontWeight: '600', fontSize: '0.9rem',
          color: 'var(--color-secondary-dark)', marginBottom: '1rem',
        }}>
          <Sparkles size={14} /> Kaikki mitä tarvitset
        </div>
        <h2 style={{ color: 'var(--color-primary)', marginBottom: '0.75rem' }}>
          Mitä Famulan kotipalveluun ja kotihoitoon kuuluu?
        </h2>
        <p style={{ color: '#475569', fontSize: '1.05rem', lineHeight: '1.7' }}>
          Koostamme juuri sinun näköisesi palvelukokonaisuuden — alla esimerkkejä osa-alueista. Palvelu alkaa aina ilmaisella tutustumiskäynnillä, jossa kuuntelemme toiveitasi ja suunnittelemme yhdessä arkeasi parhaiten tukevan kokonaisuuden.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(280px, 100%), 1fr))', gap: '1.5rem' }}>
        {services.map((s) => (
          <div key={s.title} className="service-card" style={{ borderTop: `4px solid ${s.borderColor}` }}>
            <div style={{ height: '180px', width: '100%', position: 'relative' }}>
              <Image src={s.image} alt={s.imageAlt} fill sizes="(max-width: 768px) 100vw, 33vw" style={{ objectFit: 'cover' }} loading="lazy" />
              {s.videoId && <ServiceVideoButton videoId={s.videoId} title={s.title} />}
            </div>
            <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.75rem', flex: 1 }}>
              <div style={{
                width: '42px', height: '42px', borderRadius: '12px',
                background: s.colorLight,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: s.color, marginBottom: '0.25rem',
              }}>
                <s.icon size={24} />
              </div>
              <h3 style={{ fontWeight: '700', color: 'var(--color-primary)', fontSize: '1.05rem', margin: 0 }}>{s.title}</h3>
              <p style={{ color: '#5b6b80', fontSize: '0.95rem', lineHeight: '1.65', margin: 0 }}>{s.short}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default HomeServices;
