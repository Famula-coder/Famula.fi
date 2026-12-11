import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Heart, Quote } from 'lucide-react';
import { team, testimonials } from '../../data/homeContent';
import { regionContent } from '../../data/regionContent';
import IntroVideo from './IntroVideo';
import TestimonialsCarousel from './TestimonialsCarousel';

/** Luottamusosio: esittelyvideo, asiakaskertomukset, aluevetäjät ja perustaja. */
const HomeCaring = () => (
  <section className="caring-section">
    <div className="container">
      <div className="caring-header">
        <div className="eyebrow">
          <Heart size={14} /> Ihmiset Famulan takana
        </div>
        <h2>Sama, tuttu hoitaja — kysy vaikka meidän asiakkailtamme</h2>
        <p>
          Jokainen Famulan hoitaja on valittu tehtäväänsä suurella sydämellä.
          Tutustumme asiakkaaseemme aina rauhassa ennen palvelun aloitusta, ja luonasi käy jatkossa aina sama, tuttu ihminen.
        </p>
      </div>

      <IntroVideo />
      <p style={{ textAlign: 'center', color: '#5b6b80', fontSize: '0.95rem', fontWeight: '600', marginTop: '1rem', marginBottom: '3rem' }}>
        ▶ Katso 1 minuutin esittely arjestamme
      </p>

      <div className="eyebrow" style={{ marginBottom: '1.25rem' }}>
        <Heart size={14} /> Tässä muutama sana niiltä, joita saamme auttaa
      </div>
      <TestimonialsCarousel>
        {testimonials.map((t, index) => (
          <div key={t.text} className="testimonial-card">
            <Quote className="testimonial-quote-icon" size={40} />
            <span className="testimonial-tag">{t.tag}</span>
            <p className="testimonial-text">&ldquo;{t.text}&rdquo;</p>
            <div className="testimonial-author-row">
              <div className="testimonial-avatar" style={{ background: index % 2 === 0 ? 'var(--color-secondary)' : 'var(--color-lavender)' }}>
                <t.icon size={20} color="white" />
              </div>
              <div className="testimonial-author-info text-left">
                <span className="testimonial-signature">{t.author}</span>
                <span className="testimonial-city">{t.city}</span>
              </div>
            </div>
            <Link href={`/${t.regionId}/`} style={{ display: 'inline-block', padding: '0.75rem 0 0.4rem', color: 'var(--color-primary)', fontWeight: '600', fontSize: '0.95rem' }}>
              {regionContent[t.regionId]?.linkLabel ?? 'Tutustu alueen palveluun'} →
            </Link>
          </div>
        ))}
      </TestimonialsCarousel>

      <div className="eyebrow" style={{ marginBottom: '1.25rem' }}>
        <Heart size={14} /> Tapaa alueesi hoitaja
      </div>
      <div className="team-grid">
        {team.map((member) => (
          <div key={member.name} className="team-card">
            <Link href={member.region} style={{ display: 'block', textDecoration: 'none', color: 'inherit', height: '100%' }}>
              <div className="team-card-img-wrap">
                <Image className="team-card-img" src={member.img} alt={member.name} fill sizes="(max-width: 768px) 50vw, 25vw" loading="lazy" />
              </div>
              <div className="team-card-body">
                <div className="team-card-name">{member.name}, {member.regionName}</div>
                {member.quote ? (
                  <p className="team-card-quote">&ldquo;{member.quote}&rdquo;</p>
                ) : (
                  member.title && <p className="team-card-quote" style={{ fontStyle: 'normal' }}>{member.title}</p>
                )}
              </div>
            </Link>
          </div>
        ))}
      </div>

      <div className="founder-card" style={{ marginTop: '3rem', marginBottom: 0 }}>
        <div className="founder-img-wrap">
          <div className="founder-img-bg" />
          <Image className="founder-img" src="/valma.webp" alt="Valma Linnanmäki, Famulan perustaja" width={200} height={200} />
        </div>
        <div className="founder-text">
          <div className="founder-name">Valma Linnanmäki</div>
          <div className="founder-role">Perustaja &amp; Toimitusjohtaja</div>
          <blockquote className="founder-quote">
            &ldquo;Perustin Famulan, koska tiesin mitä tarkoittaa kun läheistä ei ole kukaan auttamassa.
            Me Famulalla emme vain suorita tehtäviä — tuomme mukanamme oikean ihmisen, joka välittää aidosti.&rdquo;
          </blockquote>
          <Link href="/tarinamme/" className="founder-story-link">
            Lue koko tarina <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </div>
  </section>
);

export default HomeCaring;
