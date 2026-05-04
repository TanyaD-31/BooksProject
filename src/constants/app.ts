export const SLOW_LOAD_MS = 5000;
export const AUTO_DISMISS_MS = 4000;
export const MIN_QUERY_LENGTH = 2;
export const MAX_QUERY_LENGTH = 100;

export const MESSAGES = {
  SLOW_CONNECTION: 'Slow connection. Please wait…',
  ERROR_SEARCH: 'Failed to load results. Please try again.',
  ERROR_BOOK_DETAIL: 'Could not load book details. Please try again.',
  ERROR_AUTHOR_DETAIL: 'Could not load author details. Please try again.',
} as const;
