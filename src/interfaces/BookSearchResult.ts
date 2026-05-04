export interface BookSearchResult {
  key: string; // e.g. "/works/OL45804W"
  title: string;
  author_name?: string[];
  author_key?: string[]; // e.g. ["/authors/OL23919A"]
  first_publish_year?: number;
  edition_count?: number;
  cover_i?: number;
  number_of_pages_median?: number;
}
