import type { AuthorDetail, AuthorWork, BookDetail, BookSearchResult } from '../../src/types';

export const mockBookSearchResult: BookSearchResult = {
  key: '/works/OL82563W',
  title: "Harry Potter and the Philosopher's Stone",
  author_name: ['J. K. Rowling'],
  author_key: ['OL23919A'],
  first_publish_year: 1997,
  edition_count: 100,
  cover_i: 8739161,
};

export const mockSearchResponse = {
  docs: [mockBookSearchResult],
  numFound: 42,
};

export const mockBookDetail: BookDetail = {
  key: '/works/OL82563W',
  title: "Harry Potter and the Philosopher's Stone",
  description: 'A boy discovers he is a wizard.',
  subjects: ['Magic', 'Wizards', 'Fantasy'],
  covers: [8739161],
};

export const mockAuthorDetail: AuthorDetail = {
  name: 'J. K. Rowling',
  birth_date: '31 July 1965',
  bio: { type: '/type/text', value: 'British author best known for Harry Potter.' },
  photos: [5543033],
  personal_name: 'Joanne K. Rowling',
};

export const mockAuthorWork: AuthorWork = {
  key: '/works/OL82563W',
  title: "Harry Potter and the Philosopher's Stone",
};
