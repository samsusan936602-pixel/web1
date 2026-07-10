import type { LocalizedText } from "../types";

export type ArticleSection = {
  heading: LocalizedText;
  body: LocalizedText;
};

export type Article = {
  slug: string;
  title: LocalizedText;
  excerpt: LocalizedText;
  bodySections: ArticleSection[];
  heroImage: string;
  tags: string[];
  publishedAt: string;
  seo: {
    title: LocalizedText;
    description: LocalizedText;
  };
  relatedProductSlugs: string[];
};

export type LookbookEntry = {
  title: LocalizedText;
  room: LocalizedText;
  image: string;
  imageAlt: LocalizedText;
  imagePosition?: string;
  linkedProductSlugs: string[];
  stylingNote: LocalizedText;
  principle: LocalizedText;
  steps: LocalizedText[];
};

export type MaterialGuide = {
  material: LocalizedText;
  image: string;
  care: LocalizedText;
  durability: LocalizedText;
  bestUses: LocalizedText;
  relatedProductSlugs: string[];
};
