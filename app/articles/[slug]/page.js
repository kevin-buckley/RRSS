import Link from "next/link";
import { getArticle, getAllSlugs } from "../../../lib/articles";
import { notFound } from "next/navigation";
import { ArticleHero } from "../../components/Illustrations";
import { MarkdownContent } from "../../components/Markdown";

export function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

export function generateMetadata({ params }) {
  const article = getArticle(params.slug);
  if (!article) return {};
  return {
    title: `${article.title} | Round Rock Sasquatch Society`,
    description: article.excerpt,
  };
}

export default function ArticlePage({ params }) {
  const article = getArticle(params.slug);
  if (!article) notFound();

  return (
    <>
      <section className="article-hero">
        <ArticleHero variant={article.heroVariant} />
        <div className="article-hero-overlay">
          <div className="container">
            <p className="article-date">{article.date}</p>
            <h1 className="article-title">{article.title}</h1>
          </div>
        </div>
      </section>

      <div className="container">
        <Link href="/" className="article-back">
          ← Back to all reports
        </Link>
        <div className="article-body">
          <MarkdownContent content={article.content} sectionDividers={true} />
        </div>
      </div>
    </>
  );
}
