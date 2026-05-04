import { renderHook, act } from '@testing-library/react-native';
import { useAuthorDetail } from '../../src/hooks/useAuthorDetail';
import { useCache } from '../../src/cache';
import { getAuthorDetail, getAuthorWorks } from '../../src/api/openLibrary';
import { mockAuthorDetail, mockAuthorWork } from '../mocks/apiResponses.mock';

jest.mock('../../src/cache', () => ({ useCache: jest.fn() }));
jest.mock('../../src/api/openLibrary', () => ({
  getAuthorDetail: jest.fn(),
  getAuthorWorks: jest.fn(),
}));

const mockDispatch = jest.fn();
const mockGetAuthorDetail = getAuthorDetail as jest.MockedFunction<
  typeof getAuthorDetail
>;
const mockGetAuthorWorks = getAuthorWorks as jest.MockedFunction<
  typeof getAuthorWorks
>;

const setupCache = (authors: Record<string, unknown> = {}) => {
  (useCache as jest.Mock).mockReturnValue({
    state: { books: {}, authors, searches: {}, searchHistory: [] },
    dispatch: mockDispatch,
    isHydrated: true,
  });
};

beforeEach(() => {
  jest.clearAllMocks();
  setupCache();
});

describe('useAuthorDetail', () => {
  it('starts with null author and no loading or error', () => {
    const { result } = renderHook(() => useAuthorDetail());
    expect(result.current.author).toBeNull();
    expect(result.current.works).toEqual([]);
    expect(result.current.isLoading).toBe(false);
    expect(result.current.error).toBe(false);
  });

  it('sets isLoading while fetching then populates author and works on success', async () => {
    let resolve: (v: any) => void;
    mockGetAuthorDetail.mockReturnValueOnce(
      new Promise(r => {
        resolve = r;
      }),
    );
    mockGetAuthorWorks.mockResolvedValueOnce([mockAuthorWork]);

    const { result } = renderHook(() => useAuthorDetail());

    act(() => {
      result.current.fetchAuthorDetail('OL23919A');
    });
    expect(result.current.isLoading).toBe(true);

    await act(async () => {
      resolve!(mockAuthorDetail);
    });

    expect(result.current.isLoading).toBe(false);
    expect(result.current.author).toEqual(mockAuthorDetail);
    expect(result.current.works).toEqual([mockAuthorWork]);
    expect(result.current.error).toBe(false);
  });

  it('dispatches SET_AUTHOR after successful fetch', async () => {
    mockGetAuthorDetail.mockResolvedValueOnce(mockAuthorDetail);
    mockGetAuthorWorks.mockResolvedValueOnce([mockAuthorWork]);

    const { result } = renderHook(() => useAuthorDetail());

    await act(async () => {
      result.current.fetchAuthorDetail('OL23919A');
    });

    expect(mockDispatch).toHaveBeenCalledWith({
      type: 'SET_AUTHOR',
      key: 'OL23919A',
      data: { author: mockAuthorDetail, works: [mockAuthorWork] },
    });
  });

  it('sets error and does not dispatch when author fetch fails', async () => {
    mockGetAuthorDetail.mockRejectedValueOnce(new Error('Network error'));
    mockGetAuthorWorks.mockResolvedValueOnce([mockAuthorWork]);

    const { result } = renderHook(() => useAuthorDetail());

    await act(async () => {
      result.current.fetchAuthorDetail('OL23919A');
    });

    expect(result.current.error).toBe(true);
    expect(result.current.author).toBeNull();
    expect(mockDispatch).not.toHaveBeenCalled();
  });

  it('still sets author when works fetch fails', async () => {
    mockGetAuthorDetail.mockResolvedValueOnce(mockAuthorDetail);
    mockGetAuthorWorks.mockRejectedValueOnce(new Error('Works failed'));

    const { result } = renderHook(() => useAuthorDetail());

    await act(async () => {
      result.current.fetchAuthorDetail('OL23919A');
    });

    expect(result.current.author).toEqual(mockAuthorDetail);
    expect(result.current.works).toEqual([]);
    expect(result.current.error).toBe(false);
  });

  it('does not set error for AbortError on author fetch', async () => {
    const err = Object.assign(new Error('Aborted'), { name: 'AbortError' });
    mockGetAuthorDetail.mockRejectedValueOnce(err);
    mockGetAuthorWorks.mockResolvedValueOnce([]);

    const { result } = renderHook(() => useAuthorDetail());

    await act(async () => {
      result.current.fetchAuthorDetail('OL23919A');
    });

    expect(result.current.error).toBe(false);
  });

  it('serves cache hit without calling the API', async () => {
    setupCache({
      OL23919A: { author: mockAuthorDetail, works: [mockAuthorWork] },
    });

    const { result } = renderHook(() => useAuthorDetail());

    await act(async () => {
      result.current.fetchAuthorDetail('OL23919A');
    });

    expect(mockGetAuthorDetail).not.toHaveBeenCalled();
    expect(mockGetAuthorWorks).not.toHaveBeenCalled();
    expect(result.current.author).toEqual(mockAuthorDetail);
    expect(result.current.works).toEqual([mockAuthorWork]);
  });

  it('aborts both requests on unmount', async () => {
    const signals: (AbortSignal | undefined)[] = [];
    mockGetAuthorDetail.mockImplementationOnce((_key, signal) => {
      signals.push(signal);
      return new Promise(() => {});
    });
    mockGetAuthorWorks.mockImplementationOnce((_key, signal) => {
      signals.push(signal);
      return new Promise(() => {});
    });

    const { result, unmount } = renderHook(() => useAuthorDetail());

    act(() => {
      result.current.fetchAuthorDetail('OL23919A');
    });

    expect(signals.every(s => s?.aborted === false)).toBe(true);

    unmount();

    expect(signals.every(s => s?.aborted === true)).toBe(true);
  });
});
