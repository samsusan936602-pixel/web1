import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useTranslation } from "next-i18next/pages";
import { tText } from "@/lib/catalog";
import type { Article } from "@/lib/contracts/content";

type ArticleCardProps = {
  article: Article;
  locale?: string;
};

export function ArticleCard({ article, locale }: ArticleCardProps) {
  const { t } = useTranslation("common");

  return (
    <article className="article-card">
      <Link className="article-card__image" href={`/journal/${article.slug}`} aria-label={tText(article.title, locale)}>
        <Image src={article.heroImage} alt="" fill sizes="(max-width: 768px) 100vw, 33vw" />
      </Link>
      <div className="article-card__body">
        <div className="article-card__meta">
          <span>{new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric" }).format(new Date(article.publishedAt))}</span>
          <span>{article.tags[0]}</span>
        </div>
        <h2>
          <Link href={`/journal/${article.slug}`}>{tText(article.title, locale)}</Link>
        </h2>
        <p>{tText(article.excerpt, locale)}</p>
        <Link className="inline-link" href={`/journal/${article.slug}`}>
          {t("pages.journal.readNote")} <ArrowRight size={16} />
        </Link>
      </div>
    </article>
  );
}
