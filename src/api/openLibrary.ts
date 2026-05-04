import type { AuthorDetail, AuthorWork } from '../types';
import { BookDetail, BookSearchResult, SearchResponse } from '../types';
import { CoverSize } from '../enums';

const BASE_URL = 'https://openlibrary.org';

const escapePhrase = (query: string): string =>
  query.replace(/\\/g, '\\\\').replace(/"/g, '\\"');
const COVERS_URL = 'https://covers.openlibrary.org';
const FIELDS =
  'key,title,author_name,author_key,first_publish_year,edition_count,cover_i,number_of_pages_median';
export const PAGE_SIZE = 20;
export const MAX_RESULT_PAGES = 50;

const isIsbn = (query: string): boolean => {
  const digits = query.replace(/[^0-9X]/gi, '');
  return digits.length === 10 || digits.length === 13;
};

export const getCoverUrl = (
  coverId: number,
  size: CoverSize = CoverSize.MEDIUM,
): string => {
  return `${COVERS_URL}/b/id/${coverId}-${size}.jpg`;
};

export const getDescription = (
  value?: string | { type: string; value: string },
): string => {
  if (!value) return '';
  return typeof value === 'string' ? value : value.value;
};

export const getAuthorBio = getDescription;

export const searchBooks = async (
  query: string,
  signal?: AbortSignal,
  page = 1,
): Promise<{ docs: BookSearchResult[]; numFound: number }> => {
  const offset = (page - 1) * PAGE_SIZE;
  const searchClause = isIsbn(query)
    ? `isbn:(${query.replace(/[^0-9X]/gi, '')})`
    : `title:"${escapePhrase(query)}" OR author_name:"${escapePhrase(query)}"`;
  const scopedQuery = `(${searchClause})`;
  const url = `${BASE_URL}/search.json?q=${encodeURIComponent(
    scopedQuery,
  )}&limit=${PAGE_SIZE}&offset=${offset}&fields=${FIELDS}`;
  const response = await fetch(url, { signal });
  if (!response.ok) throw new Error('Search failed');
  const data: SearchResponse = await response.json();
  return { docs: data.docs, numFound: data.numFound };
};

export const getBookDetail = async (
  workKey: string,
  signal?: AbortSignal,
): Promise<BookDetail> => {
  const url = `${BASE_URL}${workKey}.json`;
  const response = await fetch(url, { signal });
  if (!response.ok) throw new Error('Failed to fetch book details');
  return response.json();
};

export const getAuthorPhotoUrl = (
  photoId: number,
  size: CoverSize = CoverSize.LARGE,
): string => {
  return `${COVERS_URL}/a/id/${photoId}-${size}.jpg`;
};

export const getAuthorDetail = async (
  authorKey: string,
  signal?: AbortSignal,
): Promise<AuthorDetail> => {
  const url = `${BASE_URL}/authors/${authorKey}.json`;
  const response = await fetch(url, { signal });
  if (!response.ok) throw new Error('Failed to fetch author details');
  return response.json();
};

export const getAuthorWorks = async (
  authorKey: string,
  signal?: AbortSignal,
): Promise<AuthorWork[]> => {
  const url = `${BASE_URL}/authors/${authorKey}/works.json?limit=8&fields=key,title`;
  const response = await fetch(url, { signal });
  if (!response.ok) return [];
  const data = await response.json();
  return data.entries ?? [];
};
