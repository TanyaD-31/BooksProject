import { renderHook, act } from '@testing-library/react-native';
import { useBookDetail } from '../../src/hooks/useBookDetail';
import { useCache } from '../../src/cache';
import { getBookDetail } from '../../src/api/openLibrary';
import { mockBookDetail } from '../mocks/apiResponses.mock';

jest.mock('../../src/cache', () => ({ useCache: jest.fn() }));
jest.mock('../../src/api/openLibrary', () => ({ getBookDetail: jest.fn() }));

const mockDispatch = jest.fn();
const mockGetBookDetail = getBookDetail as jest.MockedFunction<
  typeof getBookDetail
>;

const setupCache = (books: Record<string, unknown> = {}) => {
  (useCache as jest.Mock).mockReturnValue({
    state: { books, authors: {}, searches: {}, searchHistory: [] },
    dispatch: mockDispatch,
    isHydrated: true,
  });
};

beforeEach(() => {
  jest.clearAllMocks();
  setupCache();
});

describe('useBookDetail', () => {
  it('starts with null detail and no loading or error', () => {
    const { result } = renderHook(() => useBookDetail());
    expect(result.current.detail).toBeNull();
    expect(result.current.isLoading).toBe(false);
    expect(result.current.error).toBe(false);
  });

  it('sets isLoading while fetching then populates detail on success', async () => {
    let resolve: (v: any) => void;
    mockGetBookDetail.mockReturnValueOnce(
      new Promise(r => {
        resolve = r;
      }),
    );

    const { result } = renderHook(() => useBookDetail());

    act(() => {
      result.current.fetchBookDetail('/works/OL82563W');
    });
    expect(result.current.isLoading).toBe(true);

    await act(async () => {
      resolve!(mockBookDetail);
    });

    expect(result.current.isLoading).toBe(false);
    expect(result.current.detail).toEqual(mockBookDetail);
    expect(result.current.error).toBe(false);
  });

  it('dispatches SET_BOOK after a successful fetch', async () => {
    mockGetBookDetail.mockResolvedValueOnce(mockBookDetail);

    const { result } = renderHook(() => useBookDetail());

    await act(async () => {
      result.current.fetchBookDetail('/works/OL82563W');
    });

    expect(mockDispatch).toHaveBeenCalledWith({
      type: 'SET_BOOK',
      key: '/works/OL82563W',
      data: mockBookDetail,
    });
  });

  it('sets error on fetch failure', async () => {
    mockGetBookDetail.mockRejectedValueOnce(new Error('Network error'));

    const { result } = renderHook(() => useBookDetail());

    await act(async () => {
      result.current.fetchBookDetail('/works/OL82563W');
    });

    expect(result.current.error).toBe(true);
    expect(result.current.isLoading).toBe(false);
  });

  it('does not set error for AbortError', async () => {
    const err = Object.assign(new Error('Aborted'), { name: 'AbortError' });
    mockGetBookDetail.mockRejectedValueOnce(err);

    const { result } = renderHook(() => useBookDetail());

    await act(async () => {
      result.current.fetchBookDetail('/works/OL82563W');
    });

    expect(result.current.error).toBe(false);
  });

  it('serves cache hit without calling the API', async () => {
    setupCache({ '/works/OL82563W': mockBookDetail });

    const { result } = renderHook(() => useBookDetail());

    await act(async () => {
      result.current.fetchBookDetail('/works/OL82563W');
    });

    expect(mockGetBookDetail).not.toHaveBeenCalled();
    expect(result.current.detail).toEqual(mockBookDetail);
  });

  it('aborts the in-flight request on unmount', async () => {
    let capturedSignal: AbortSignal | undefined;
    mockGetBookDetail.mockImplementationOnce((_key, signal) => {
      capturedSignal = signal;
      return new Promise(() => {}); // never resolves
    });

    const { result, unmount } = renderHook(() => useBookDetail());

    act(() => {
      result.current.fetchBookDetail('/works/OL82563W');
    });

    expect(capturedSignal?.aborted).toBe(false);

    unmount();

    expect(capturedSignal?.aborted).toBe(true);
  });
});
