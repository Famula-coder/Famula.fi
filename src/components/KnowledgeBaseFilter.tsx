"use client";
import { useState, type ReactNode } from 'react';

export interface KnowledgeBaseCard {
  key: string;
  category: string;
  node: ReactNode;
}

interface Props {
  /** Palvelimella piirretty yläosa (otsikko ja johdanto). */
  intro: ReactNode;
  categories: string[];
  cards: KnowledgeBaseCard[];
}

const ALL = 'Kaikki';

/** Tietopankin kategoriasuodatin. Kortit tulevat valmiina palvelimelta. */
const KnowledgeBaseFilter = ({ intro, categories, cards }: Props) => {
  const [active, setActive] = useState(ALL);
  const visible = active === ALL ? cards : cards.filter((card) => card.category === active);

  return (
    <>
      <div className="kb-hero">
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          {intro}
          <div className="filter-buttons">
            {[ALL, ...categories].map((category) => (
              <button
                key={category}
                type="button"
                aria-pressed={active === category}
                className={`filter-btn ${active === category ? 'active' : ''}`}
                onClick={() => setActive(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className="article-grid">
        {visible.map((card) => card.node)}
      </div>
    </>
  );
};

export default KnowledgeBaseFilter;
