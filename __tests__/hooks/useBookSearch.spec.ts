import { renderHook, act } from '@testing-library/react-native';
import { useBookSearch } from '../../src/hooks/useBookSearch';
import { useCache } from '../../src/cache';
import { searchBooks, PAGE_SIZE } from '../../src/api/openLibrary';
import { mockBookSearchResult } from '../mocks/apiResponses.mock';

jest.mock('../../src/cache', () => ({ useCache: jest.fn() }));
jest.mock('../../src/api/openLibrary', () => ({
  searchBooks: jest.fn(),
  PAGE_SIZE: 20,
  MAX_RESULT_PAGES: 50,
}));

const mockDispatch = jest.fn();
const mockSearchBooks = searchBooks as jest.MockedFunction<typeof searchBooks>;

const setupCache = (searches: Record<string, unknown> = {}) => {
  (useCache as jest.Mock).mockReturnValue({
    state: { books: {}, authors: {}, searches, searchHistory: [] },
    dispatch: mockDispatch,
    isHydrated: true,
  });
};

beforeEach(() => {
  jest.clearAllMocks();
  setupCache();
});

describe('useBookSearch', () => {
  it('starts with null result and no loading or error', () => {
    const { result } = renderHook(() => useBookSearch());
    expect(result.current.result).toBeNull();
    expect(result.current.isLoading).toBe(false);
    expect(result.current.error).toBe(false);
    expect(result.current.page).toBe(1);
  });

  it('sets isLoading while fetching then resolves with results', async () => {
    let resolve: (v: any) => void;
    mockSearchBooks.mockReturnValueOnce(
      new Promise(r => {
        resolve = r;
      }),
    );

    const { result } = renderHook(() => useBookSearch());

    act(() => {
      result.current.fetchBooksList('harry');
    });
    expect(result.current.isLoading).toBe(true);

    await act(async () => {
      resolve!({ docs: [mockBookSearchResult], numFound: 1 });
    });

    expect(result.current.isLoading).toBe(false);
    expect(result.current.result?.results).toEqual([mockBookSearchResult]);
    expect(result.current.result?.totalResults).toBe(1);
    expect(result.current.error).toBe(false);
  });

  it('sets error on fetch failure', async () => {
    mockSearchBooks.mockRejectedValueOnce(new Error('Network error'));

    const { result } = renderHook(() => useBookSearch());

    await act(async () => {
      result.current.fetchBooksList('harry');
    });

    expect(result.current.error).toBe(true);
    expect(result.current.isLoading).toBe(false);
  });

  it('does not set error for AbortError', async () => {
    const err = Object.assign(new Error('Aborted'), { name: 'AbortError' });
    mockSearchBooks.mockRejectedValueOnce(err);

    const { result } = renderHook(() => useBookSearch());

    await act(async () => {
      result.current.fetchBooksList('harry');
    });

    expect(result.current.error).toBe(false);
  });

  it('serves cache hit without calling the API', async () => {
    setupCache({
      'harry:1': { results: [mockBookSearchResult], numFound: 1 },
    });

    const { result } = renderHook(() => useBookSearch());

    await act(async () => {
      result.current.fetchBooksList('harry');
    });

    expect(mockSearchBooks).not.toHaveBeenCalled();
    expect(result.current.result?.results).toEqual([mockBookSearchResult]);
  });

  it('dispatches SET_SEARCH after a successful fetch', async () => {
    mockSearchBooks.mockResolvedValueOnce({
      docs: [mockBookSearchResult],
      numFound: 1,
    });

    const { result } = renderHook(() => useBookSearch());

    await act(async () => {
      result.current.fetchBooksList('harry');
    });

    expect(mockDispatch).toHaveBeenCalledWith({
      type: 'SET_SEARCH',
      key: 'harry:1',
      data: { results: [mockBookSearchResult], numFound: 1 },
    });
  });

  it('passes the correct page number to the API via goToPage', async () => {
    mockSearchBooks.mockResolvedValue({ docs: [], numFound: 0 });

    const { result } = renderHook(() => useBookSearch());

    await act(async () => {
      result.current.fetchBooksList('harry');
    });
    await act(async () => {
      result.current.goToPage(3);
    });

    expect(mockSearchBooks).toHaveBeenLastCalledWith(
      expect.any(String),
      expect.any(AbortSignal),
      3,
    );
  });

  it('calculates totalPages from numFound and PAGE_SIZE', async () => {
    mockSearchBooks.mockResolvedValueOnce({ docs: [], numFound: 45 });

    const { result } = renderHook(() => useBookSearch());

    await act(async () => {
      result.current.fetchBooksList('harry');
    });

    expect(result.current.result?.totalPages).toBe(Math.ceil(45 / PAGE_SIZE));
  });
});
