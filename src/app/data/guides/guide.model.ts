import { Faq } from '../site/author.data';

export interface GuideTable {
  caption?: string;
  headers: string[];
  rows: string[][];
}

export interface GuideSection {
  heading: string;
  /** Paragraphs separated by a blank line. */
  body: string;
  bullets?: string[];
  table?: GuideTable;
}

export interface Guide {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  summary: string;
  /** Two or three sentences that answer the search question directly. */
  quickAnswer: string;
  sections: GuideSection[];
  faqs: Faq[];
  relatedCases: string[];
  relatedLessons: string[];
}
