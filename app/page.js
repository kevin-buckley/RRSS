import Link from "next/link";
import { articles } from "../lib/articles";
import { ForestHero, ArticleHero, FootprintDivider } from "./components/Illustrations";

export default function Home() {
  return (
    <>
      <section className="home-hero">
        <ForestHero />
        <div className="home-hero-overlay">
          <div className="container">
            <h1 className="home-hero-title">
              Field reports from the cedar breaks.
            </h1>
            <p className="home-hero-sub">
              Documenting Sasquatch activity in and around Round Rock, Texas.
              Eyewitness accounts, tracking guides, and the occasional
              suspiciously large footprint.
            </p>
          </div>
        </div>
      </section>

      <div className="container">
        <p className="home-intro">
          Williamson County's most unusual hobby — practiced quietly along the
          Brushy Creek corridor by people who own more trail cameras than is
          strictly normal.
        </p>

        <FootprintDivider />

        <h2 className="articles-heading">Latest Field Reports</h2>

        <div className="article-list">
          {articles.map((article) => (
            <article className="article-card" key={article.slug}>
              <Link href={`/articles/${article.slug}`} className="article-card-media-link">
                <div className="article-card-media">
                  <ArticleHero variant={article.heroVariant} />
                </div>
              </Link>
              <div className="article-card-body">
                <p className="article-card-date">{article.date}</p>
                <h3 className="article-card-title">
                  <Link href={`/articles/${article.slug}`}>{article.title}</Link>
                </h3>
                <p className="article-card-excerpt">{article.excerpt}</p>
                <Link href={`/articles/${article.slug}`} className="article-card-readmore">
                  Read the report →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </>
  );
}
