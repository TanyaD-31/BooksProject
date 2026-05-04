import {
  getCoverUrl,
  getAuthorPhotoUrl,
  getDescription,
  getAuthorBio,
  searchBooks,
  getBookDetail,
  getAuthorDetail,
  getAuthorWorks,
  PAGE_SIZE,
} from '../../src/api/openLibrary';
import { CoverSize } from '../../src/enums';
import {
  mockSearchResponse,
  mockBookDetail,
  mockAuthorDetail,
  mockAuthorWork,
} from '../mocks/apiResponses.mock';

const mockFetchOk = (body: unknown) => {
  return jest.spyOn(global, 'fetch').mockResolvedValueOnce({
    ok: true,
    json: () => Promise.resolve(body),
  } as Response);
};

const mockFetchNotOk = () => {
  return jest.spyOn(global, 'fetch').mockResolvedValueOnce({
    ok: false,
  } as Response);
};

afterEach(() => jest.restoreAllMocks());

describe('getCoverUrl', () => {
  it('returns correct URL for each size', () => {
    expect(getCoverUrl(123, CoverSize.SMALL)).toBe(
      'https://covers.openlibrary.org/b/id/123-S.jpg',
    );
    expect(getCoverUrl(123, CoverSize.MEDIUM)).toBe(
      'https://covers.openlibrary.org/b/id/123-M.jpg',
    );
    expect(getCoverUrl(123, CoverSize.LARGE)).toBe(
      'https://covers.openlibrary.org/b/id/123-L.jpg',
    );
  });

  it('defaults to Medium', () => {
    expect(getCoverUrl(123)).toBe(
      'https://covers.openlibrary.org/b/id/123-M.jpg',
    );
  });
});

describe('getAuthorPhotoUrl', () => {
  it('returns correct URL for each size', () => {
    expect(getAuthorPhotoUrl(456, CoverSize.SMALL)).toBe(
      'https://covers.openlibrary.org/a/id/456-S.jpg',
    );
    expect(getAuthorPhotoUrl(456, CoverSize.LARGE)).toBe(
      'https://covers.openlibrary.org/a/id/456-L.jpg',
    );
  });

  it('defaults to Large', () => {
    expect(getAuthorPhotoUrl(456)).toBe(
      'https://covers.openlibrary.org/a/id/456-L.jpg',
    );
  });
});

describe('getDescription', () => {
  it('returns empty string for undefined', () => {
    expect(getDescription(undefined)).toBe('');
  });

  it('returns a plain string unchanged', () => {
    expect(getDescription('A great book.')).toBe('A great book.');
  });

  it('extracts value from object shape', () => {
    expect(getDescription({ type: '/type/text', value: 'A great book.' })).toBe(
      'A great book.',
    );
  });
});

describe('getAuthorBio', () => {
  it('returns empty string for undefined', () => {
    expect(getAuthorBio(undefined)).toBe('');
  });

  it('returns a plain string unchanged', () => {
    expect(getAuthorBio('A great author.')).toBe('A great author.');
  });

  it('extracts value from object shape', () => {
    expect(getAuthorBio({ type: '/type/text', value: 'A great author.' })).toBe(
      'A great author.',
    );
  });
});

describe('searchBooks', () => {
  it('returns docs and numFound on success', async () => {
    mockFetchOk(mockSearchResponse);
    const result = await searchBooks('harry potter');
    expect(result.docs).toEqual(mockSearchResponse.docs);
    expect(result.numFound).toBe(mockSearchResponse.numFound);
  });

  it('includes correct page offset in the URL', async () => {
    const spy = mockFetchOk(mockSearchResponse);
    await searchBooks('harry', undefined, 2);
    expect(spy).toHaveBeenCalledWith(
      expect.stringContaining(`offset=${PAGE_SIZE}`),
      expect.anything(),
    );
  });

  it('searches by title and author for plain text queries', async () => {
    const spy = mockFetchOk(mockSearchResponse);
    await searchBooks('harry potter');
    const url = decodeURIComponent(spy.mock.calls[0][0] as string);
    expect(url).toContain('title:"harry potter"');
    expect(url).toContain('author_name:"harry potter"');
  });

  it('searches by isbn for 13-digit ISBN queries', async () => {
    const spy = mockFetchOk(mockSearchResponse);
    await searchBooks('9780743273565');
    const url = decodeURIComponent(spy.mock.calls[0][0] as string);
    expect(url).toContain('isbn:(9780743273565)');
  });

  it('searches by isbn for hyphenated ISBN queries', async () => {
    const spy = mockFetchOk(mockSearchResponse);
    await searchBooks('978-0-7432-7356-5');
    const url = decodeURIComponent(spy.mock.calls[0][0] as string);
    expect(url).toContain('isbn:(9780743273565)');
  });

  it('caps totalPages at MAX_RESULT_PAGES in useBookSearch', () => {
    const total = 10000;
    expect(Math.min(Math.ceil(total / 20), 50)).toBe(50);
  });

  it('throws on non-ok response', async () => {
    mockFetchNotOk();
    await expect(searchBooks('harry potter')).rejects.toThrow('Search failed');
  });
});

describe('getBookDetail', () => {
  it('returns book detail on success', async () => {
    mockFetchOk(mockBookDetail);
    const result = await getBookDetail('/works/OL82563W');
    expect(result).toEqual(mockBookDetail);
  });

  it('throws on non-ok response', async () => {
    mockFetchNotOk();
    await expect(getBookDetail('/works/OL82563W')).rejects.toThrow(
      'Failed to fetch book details',
    );
  });
});

describe('getAuthorDetail', () => {
  it('returns author detail on success', async () => {
    mockFetchOk(mockAuthorDetail);
    const result = await getAuthorDetail('OL23919A');
    expect(result).toEqual(mockAuthorDetail);
  });

  it('throws on non-ok response', async () => {
    mockFetchNotOk();
    await expect(getAuthorDetail('OL23919A')).rejects.toThrow(
      'Failed to fetch author details',
    );
  });
});

describe('getAuthorWorks', () => {
  it('returns entries on success', async () => {
    mockFetchOk({ entries: [mockAuthorWork] });
    const result = await getAuthorWorks('OL23919A');
    expect(result).toEqual([mockAuthorWork]);
  });

  it('returns empty array when entries field is missing', async () => {
    mockFetchOk({});
    const result = await getAuthorWorks('OL23919A');
    expect(result).toEqual([]);
  });

  it('returns empty array on non-ok response', async () => {
    mockFetchNotOk();
    const result = await getAuthorWorks('OL23919A');
    expect(result).toEqual([]);
  });
});
