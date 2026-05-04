import type {
  AuthorDetail,
  AuthorWork,
  BookDetail,
  BookSearchResult,
} from '../types';

export interface SearchEntry {
  results: BookSearchResult[];
  numFound: number;
}

export interface AuthorEntry {
  author: AuthorDetail;
  works: AuthorWork[];
}

export interface CacheState {
  books: Record<string, BookDetail>;
  authors: Record<string, AuthorEntry>;
  searches: Record<string, SearchEntry>;
  searchHistory: string[];
}

export type CacheAction =
  | { type: 'SET_BOOK'; key: string; data: BookDetail }
  | { type: 'SET_AUTHOR'; key: string; data: AuthorEntry }
  | { type: 'SET_SEARCH'; key: string; data: SearchEntry }
  | { type: 'ADD_SEARCH_HISTORY'; query: string }
  | { type: 'REMOVE_FROM_SEARCH_HISTORY'; value: string }
  | { type: 'HYDRATE'; state: CacheState };

export const SEARCH_HISTORY_LIMIT = 8;

export const initialCacheState: CacheState = {
  books: {},
  authors: {},
  searches: {},
  searchHistory: [],
};

export const cacheReducer = (
  state: CacheState,
  action: CacheAction,
): CacheState => {
  switch (action.type) {
    case 'SET_BOOK':
      return { ...state, books: { ...state.books, [action.key]: action.data } };
    case 'SET_AUTHOR':
      return {
        ...state,
        authors: { ...state.authors, [action.key]: action.data },
      };
    case 'SET_SEARCH':
      return {
        ...state,
        searches: { ...state.searches, [action.key]: action.data },
      };
    case 'ADD_SEARCH_HISTORY': {
      const deduped = [
        action.query,
        ...state.searchHistory.filter(entry => entry !== action.query),
      ];
      return {
        ...state,
        searchHistory: deduped.slice(0, SEARCH_HISTORY_LIMIT),
      };
    }
    case 'REMOVE_FROM_SEARCH_HISTORY': {
      return {
        ...state,
        searchHistory: state.searchHistory.filter(entry => entry !== action.value),
      };
    }
    case 'HYDRATE':
      return action.state;
    default:
      return state;
  }
};
