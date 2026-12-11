"use client";
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import type { Article as ArticleData } from '../data/articles';
import type { ArticleMeta } from '../data/articleMeta';
import { ArrowLeft, Play, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import './Article.css';

export interface PageLink {
  href: string;
  label: string;
}

export interface RegionLink extends PageLink {
  name: string;
}

interface ArticleProps {
  article: ArticleData;
  meta?: ArticleMeta;
  /** Alue- ja kaupunkisivut, joiden teemaan artikkeli kuuluu. */
  relatedPages: PageLink[];
  /** Näkyvät alueet: valintalista ja linkit. */
  regionLinks: RegionLink[];
}

const formatDate = (iso: string) => {
  const [year, month, day] = iso.split('-').map(Number);
  return `${day}.${month}.${year}`;
};

const Article = ({ article, meta, relatedPages, regionLinks }: ArticleProps) => {
  const router = useRouter();
  const [activeVideo, setActiveVideo] = useState<string | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [article.slug]);

  return (
    <>


      <div className="article-hero">
        <div className="article-hero-inner">
          <div style={{ marginBottom: '2rem' }}>
            <Link href="/tietopankki/" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: 'var(--color-primary)', textDecoration: 'none', fontWeight: '600' }}>
              <ArrowLeft size={18} /> Palaa tietopankkiin
            </Link>
          </div>
          <div className="article-category">{article.category}</div>
          <h1 className="article-title">{article.title}</h1>
          {meta && (
            <p style={{ color: 'var(--color-primary)', fontSize: '0.95rem', margin: '1rem 0 0' }}>
              {meta.author}, Famula Group Oy · Julkaistu {formatDate(article.publishedDate)} · Tiedot tarkistettu {formatDate(meta.reviewedDate)}
            </p>
          )}
        </div>
      </div>

      <div className="article-content">
        {article.videoId && (
          <div 
            onClick={() => setActiveVideo(article.videoId!)}
            style={{
              background: 'var(--color-background-warm)',
              borderRadius: '20px',
              padding: '2rem',
              marginBottom: '3rem',
              display: 'flex',
              alignItems: 'center',
              gap: '1.5rem',
              cursor: 'pointer',
              border: '2px dashed var(--color-secondary)',
              transition: 'transform 0.2s ease, box-shadow 0.2s ease',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.transform = 'translateY(-4px)';
              e.currentTarget.style.boxShadow = '0 10px 30px rgba(0,0,0,0.05)';
            }}
            onMouseLeave={e => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = 'none';
            }}
          >
            <div style={{
              background: 'var(--color-secondary)',
              width: '60px',
              height: '60px',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white',
              flexShrink: 0,
              boxShadow: '0 4px 15px rgba(0,0,0,0.2)'
            }}>
              <Play size={28} style={{ marginLeft: '4px' }} fill="white" />
            </div>
            <div>
              <h2 style={{ margin: '0 0 0.5rem', color: 'var(--color-primary)', fontSize: '1.4rem' }}>
                Katso video aiheesta
              </h2>
              <p style={{ margin: 0, color: 'var(--color-primary)', fontSize: '1rem' }}>
                1 minuutin pikaohje videomuodossa.
              </p>
            </div>
          </div>
        )}

        <div dangerouslySetInnerHTML={{ __html: article.content }} />

        {meta && meta.sources.length > 0 && (
          <section style={{ marginTop: '2.5rem' }}>
            <h2 style={{ fontSize: '1.25rem' }}>Lähteet</h2>
            <ul style={{ paddingLeft: '1.25rem' }}>
              {meta.sources.map((source) => (
                <li key={source.url} style={{ marginBottom: '0.25rem' }}>
                  <a href={source.url} target="_blank" rel="noopener noreferrer" style={{ display: 'inline-block', padding: '0.4rem 0', color: 'var(--color-primary)', overflowWrap: 'anywhere' }}>
                    {source.label}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}

        {relatedPages.length > 0 && (
          <p style={{ marginTop: '2rem', padding: '1.25rem 1.5rem', background: 'white', borderRadius: '12px', borderLeft: '5px solid var(--color-secondary)' }}>
            Famula tarjoaa tätä apua osana kotihoidon tukipalveluja. Lue lisää:{' '}
            {relatedPages.map((page, index) => (
              <span key={page.href}>
                {index > 0 && ', '}
                <Link href={page.href} style={{ display: 'inline-block', padding: '0.5rem 0', color: 'var(--color-primary)', fontWeight: 600 }}>{page.label}</Link>
              </span>
            ))}
          </p>
        )}

        <div className="article-cta">
          <h3>Heräsikö kysyttävää?</h3>
          <p>Ota yhteyttä alueesi vetäjään, niin katsotaan yhdessä, miten voimme auttaa parhaiten juuri teidän tilanteessanne.</p>
          <div style={{ display: 'flex', justifyContent: 'center', marginTop: '1.5rem', position: 'relative', maxWidth: '300px', margin: '1.5rem auto 0' }}>
            <select
              aria-label="Valitse alueesi ja siirry alueen sivulle"
              className="cta-button"
              style={{ 
                appearance: 'none', 
                paddingRight: '2.5rem',
                cursor: 'pointer',
                border: 'none',
                outline: 'none',
                fontFamily: 'inherit',
                fontSize: '1rem',
                fontWeight: '600',
                width: '100%',
                margin: 0,
                textAlign: 'center'
              }}
              onChange={(e) => {
                if (e.target.value) router.push(e.target.value);
              }}
              defaultValue=""
            >
              <option value="" disabled>Valitse alueesi...</option>
              {regionLinks.map((region) => (
                <option key={region.href} value={region.href}>{region.name}</option>
              ))}
            </select>
            <div style={{ position: 'absolute', right: '1.2rem', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', color: 'white', display: 'flex' }}>
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>
            </div>
          </div>
          <nav aria-label="Famulan palvelualueet" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '0.25rem 1.5rem', marginTop: '1.5rem' }}>
            {regionLinks.map((region) => (
              <Link key={region.href} href={region.href} style={{ display: 'inline-block', padding: '0.5rem 0', color: 'var(--color-primary)', fontWeight: '600', fontSize: '0.95rem' }}>
                {region.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>

      {/* Video Modal (Lightbox) */}
      {activeVideo && (
        <div 
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'rgba(0,0,0,0.85)',
            zIndex: 9999,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '2rem'
          }}
          onClick={() => setActiveVideo(null)}
        >
          <button 
            onClick={() => setActiveVideo(null)}
            style={{
              position: 'absolute',
              top: '20px',
              right: '20px',
              background: 'none',
              border: 'none',
              color: 'white',
              cursor: 'pointer',
              padding: '10px'
            }}
          >
            <X size={32} />
          </button>
          <div 
            onClick={e => e.stopPropagation()}
            style={{
              width: '100%',
              maxWidth: '400px', // Shorts are vertical, keep it narrow
              aspectRatio: '9/16',
              background: 'black',
              borderRadius: '16px',
              overflow: 'hidden',
              boxShadow: '0 20px 60px rgba(0,0,0,0.3)'
            }}
          >
            <iframe
              width="100%"
              height="100%"
              src={`https://www.youtube-nocookie.com/embed/${activeVideo}?autoplay=1`}
              title="YouTube video player"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
        </div>
      )}
    </>
  );
};

export default Article;
