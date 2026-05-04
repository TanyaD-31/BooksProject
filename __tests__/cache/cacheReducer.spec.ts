import {
  cacheReducer,
  initialCacheState,
  SEARCH_HISTORY_LIMIT,
  CacheState,
} from '../../src/cache/cacheReducer';
import {
  mockBookDetail,
  mockAuthorDetail,
  mockAuthorWork,
  mockBookSearchResult,
} from '../mocks/apiResponses.mock';

describe('cacheReducer', () => {
  describe('SET_BOOK', () => {
    it('adds the book under the given key', () => {
      const next = cacheReducer(initialCacheState, {
        type: 'SET_BOOK',
        key: '/works/OL82563W',
        data: mockBookDetail,
      });
      expect(next.books['/works/OL82563W']).toEqual(mockBookDetail);
    });

    it('does not mutate other slices', () => {
      const next = cacheReducer(initialCacheState, {
        type: 'SET_BOOK',
        key: '/works/OL82563W',
        data: mockBookDetail,
      });
      expect(next.authors).toBe(initialCacheState.authors);
      expect(next.searches).toBe(initialCacheState.searches);
    });
  });

  describe('SET_AUTHOR', () => {
    it('adds the author entry under the given key', () => {
      const entry = { author: mockAuthorDetail, works: [mockAuthorWork] };
      const next = cacheReducer(initialCacheState, {
        type: 'SET_AUTHOR',
        key: 'OL23919A',
        data: entry,
      });
      expect(next.authors['OL23919A']).toEqual(entry);
    });
  });

  describe('SET_SEARCH', () => {
    it('stores search results under the given key', () => {
      const entry = { results: [mockBookSearchResult], numFound: 1 };
      const next = cacheReducer(initialCacheState, {
        type: 'SET_SEARCH',
        key: 'harry:1',
        data: entry,
      });
      expect(next.searches['harry:1']).toEqual(entry);
    });
  });

  describe('ADD_SEARCH_HISTORY', () => {
    it('prepends a new query', () => {
      const next = cacheReducer(initialCacheState, {
        type: 'ADD_SEARCH_HISTORY',
        query: 'tolkien',
      });
      expect(next.searchHistory[0]).toBe('tolkien');
    });

    it('moves a duplicate query to the front', () => {
      const state: CacheState = {
        ...initialCacheState,
        searchHistory: ['tolkien', 'rowling'],
      };
      const next = cacheReducer(state, {
        type: 'ADD_SEARCH_HISTORY',
        query: 'rowling',
      });
      expect(next.searchHistory).toEqual(['rowling', 'tolkien']);
    });

    it(`caps history at ${SEARCH_HISTORY_LIMIT} entries`, () => {
      const full = Array.from(
        { length: SEARCH_HISTORY_LIMIT },
        (_, i) => `q${i}`,
      );
      const state: CacheState = { ...initialCacheState, searchHistory: full };
      const next = cacheReducer(state, {
        type: 'ADD_SEARCH_HISTORY',
        query: 'new',
      });
      expect(next.searchHistory).toHaveLength(SEARCH_HISTORY_LIMIT);
      expect(next.searchHistory[0]).toBe('new');
    });
  });

  describe('REMOVE_FROM_SEARCH_HISTORY', () => {
    it('removes query from the list ', () => {
      const state: CacheState = {
        ...initialCacheState,
        searchHistory: ['tolkien', 'rowling'],
      };
      const next = cacheReducer(state, {
        type: 'REMOVE_FROM_SEARCH_HISTORY',
        value: 'rowling',
      });
      expect(next.searchHistory).toEqual(['tolkien']);
    });
  });

  describe('HYDRATE', () => {
    it('replaces the entire state', () => {
      const hydrated: CacheState = {
        books: { '/works/OL82563W': mockBookDetail },
        authors: {},
        searches: {},
        searchHistory: ['tolkien'],
      };
      const next = cacheReducer(initialCacheState, {
        type: 'HYDRATE',
        state: hydrated,
      });
      expect(next).toEqual(hydrated);
    });
  });

  it('returns the same state reference for unknown actions', () => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const next = cacheReducer(initialCacheState, { type: 'UNKNOWN' } as any);
    expect(next).toBe(initialCacheState);
  });
});
