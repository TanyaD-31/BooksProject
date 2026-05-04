import { BookSearchResult } from './BookSearchResult';

export interface SearchResponse {
  docs: BookSearchResult[];
  numFound: number;
}
