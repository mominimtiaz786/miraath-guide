export interface SourceReference {
  id: string;
  label: string;
  arabic?: string;
  translation: string;
  note?: string;
  /** Where to read the full text, e.g. quran.com or sunnah.com. */
  url?: string;
}
