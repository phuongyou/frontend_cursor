import { useState, useMemo } from 'react';

/**
 * Simple pagination for a list. Returns current page slice and controls.
 */
export function usePagination(items, pageSize = 25) {
  const [page, setPage] = useState(1);
  const totalPages = Math.max(1, Math.ceil((items?.length || 0) / pageSize));
  const start = (page - 1) * pageSize;
  const end = start + pageSize;
  const pageItems = useMemo(
    () => (Array.isArray(items) ? items.slice(start, end) : []),
    [items, start, end]
  );

  const goToPage = (p) => {
    const next = Math.max(1, Math.min(Number(p), totalPages));
    setPage(next);
  };

  const nextPage = () => goToPage(page + 1);
  const prevPage = () => goToPage(page - 1);

  return {
    page,
    setPage: goToPage,
    totalPages,
    pageSize,
    totalItems: items?.length || 0,
    pageItems,
    startIndex: start + 1,
    endIndex: Math.min(end, items?.length || 0),
    nextPage,
    prevPage,
    hasNext: page < totalPages,
    hasPrev: page > 1,
  };
}
