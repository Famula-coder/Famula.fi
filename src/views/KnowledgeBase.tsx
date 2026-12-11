import Link from 'next/link';
import { articles } from '../data/articles';
import * as Icons from 'lucide-react';
import { ArrowRight, BookOpen, type LucideIcon } from 'lucide-react';
import KnowledgeBaseFilter from '../components/KnowledgeBaseFilter';
import './KnowledgeBase.css';

/** Artikkelin ikoni nimen perusteella. Ikonikirjasto jää palvelimelle, selaimeen menee vain valmis kuvake. */
const iconFor = (name?: string): LucideIcon =>
  ((Icons as unknown as Record<string, LucideIcon | undefined>)[name ?? 'FileText']) ?? Icons.FileText;

const CATEGORY_COLORS: Record<string, string> = {
  'Kotitalousvähennys': '#b8532f',
  'Terveys': '#2f6f48',
  'Arki': '#7f6890',
  'Palvelut': '#2f6c91',
};

const getCategoryColor = (cat: string) => {
  const key = Object.keys(CATEGORY_COLORS).find(k => cat.toLowerCase().includes(k.toLowerCase()));
  return key ? CATEGORY_COLORS[key] : 'var(--color-secondary-dark)';
};

/** Tietopankin etusivu. Kortit piirretään palvelimella; selaimessa ajetaan vain kategoriasuodatin. */
const KnowledgeBase = () => {
  const categories = Array.from(new Set(articles.map((a) => a.category)));

  const cards = articles.map((article) => {
    const IconComp = iconFor(article.icon);
    const wordCount = article.content.replace(/<[^>]+>/g, ' ').split(/\s+/).length;
    const readMin = Math.max(2, Math.round(wordCount / 200));
    const badgeColor = getCategoryColor(article.category);
    return {
      key: article.slug,
      category: article.category,
      node: (
        <Link href={`/tietopankki/${article.slug}/`} key={article.id} className="article-card">
          <div className="card-icon-wrapper">
            <IconComp size={24} />
          </div>
          <span className="card-category-badge" style={{ background: badgeColor }}>
            {article.category}
          </span>
          <h2 className="card-title">{article.title}</h2>
          <p className="card-excerpt">{article.excerpt}</p>
          <div className="card-footer">
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              Lue artikkeli <ArrowRight size={16} />
            </span>
            <span className="card-readtime">⏱️ {readMin} min</span>
          </div>
        </Link>
      ),
    };
  });

  const intro = (
    <>
      <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '0.6rem 1.25rem', background: 'rgba(255,255,255,0.8)', color: 'var(--color-primary)', fontWeight: '600', borderRadius: '50px', marginBottom: '1.5rem' }}>
        <BookOpen size={18} color="var(--color-secondary-dark)" />
        Tietoa ja tukea
      </div>
      <h1 style={{ fontSize: '3rem', color: 'var(--color-primary)', marginBottom: '1.5rem' }}>
        Tietopankki ja oppaat
      </h1>
      <p style={{ fontSize: '1.2rem', color: '#475569', lineHeight: '1.7', marginBottom: '3rem' }}>
        Olemme koonneet tänne vastauksia mieltä askarruttaviin kysymyksiin ikääntyvien arjesta, palveluistamme ja esimerkiksi kotitalousvähennyksestä.
      </p>
    </>
  );

  return <KnowledgeBaseFilter intro={intro} categories={categories} cards={cards} />;
};

export default KnowledgeBase;
