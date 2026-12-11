import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Article, { type PageLink, type RegionLink } from '../../../views/Article';
import { articleMeta } from '../../../data/articleMeta';
import { articles } from '../../../data/articles';
import { cities } from '../../../data/cities';
import { getPagesForArticle } from '../../../data/pageAngles';
import { regionContent } from '../../../data/regionContent';
import { visibleRegions } from '../../../data/regions';

export const dynamicParams = false;

/** Alue- ja kaupunkisivut, joiden teemaan artikkeli kuuluu. Lasketaan buildissa, ettei dataa lähetetä selaimeen. */
function relatedPagesFor(slug: string): PageLink[] {
  return getPagesForArticle(slug).map((page) => {
    const [regionId, cityId] = page.key.split('/');
    const city = cities.find((c) => c.regionId === regionId && c.id === cityId);
    const label = city ? `Kotipalvelu ${city.locative}` : regionContent[regionId]?.linkLabel ?? 'Kotipalvelu';
    return { href: page.href, label };
  });
}

const regionLinks: RegionLink[] = visibleRegions.map((region) => ({
  href: `/${region.id}/`,
  name: region.name,
  label: regionContent[region.id]?.linkLabel ?? region.name,
}));

export function generateStaticParams() {
  return articles.map((article) => ({
    slug: article.slug,
  }));
}

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = articles.find(a => a.slug === slug);

  if (!article) {
    return { title: 'Famulan tietopankki' };
  }

  return {
    title: `${article.title} | Famulan tietopankki`,
    description: article.excerpt,
    alternates: {
      canonical: `https://famula.fi/tietopankki/${slug}/`,
    },
    openGraph: {
      type: 'article',
      description: article.excerpt,
      publishedTime: article.publishedDate,
      modifiedTime: articleMeta[article.slug]?.reviewedDate,
      authors: articleMeta[article.slug] ? [articleMeta[article.slug].author] : undefined,
      images: ['/images/famulasydan.png'],
    },
  };
}

export default async function ArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const article = articles.find(a => a.slug === slug);
  if (!article) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": article.title,
    "description": article.excerpt,
    "datePublished": article.publishedDate,
    "dateModified": articleMeta[article.slug]?.reviewedDate ?? article.publishedDate,
    "image": "https://famula.fi/images/famulasydan.png",
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": `https://famula.fi/tietopankki/${slug}/`,
    },
    "author": articleMeta[article.slug]
      ? { "@type": "Person", "name": articleMeta[article.slug].author, "worksFor": { "@type": "Organization", "name": "Famula Group Oy" } }
      : { "@type": "Organization", "name": "Famula Oy" },
    "publisher": {
      "@type": "Organization",
      "name": "Famula Oy",
      "logo": {
        "@type": "ImageObject",
        "url": "https://famula.fi/images/famulasydan.png",
      },
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Article
        article={article}
        meta={articleMeta[article.slug]}
        relatedPages={relatedPagesFor(article.slug)}
        regionLinks={regionLinks}
      />
    </>
  );
}
