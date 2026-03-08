import { useState, useMemo } from 'react';

/**
 * Manages filtered/sorted table data and selection.
 * Ready to swap data source for API later.
 */
export function useTableData(initialData = [], options = {}) {
  const [data, setData] = useState(initialData);
  const [selectedRowId, setSelectedRowId] = useState(null);
  const [filters, setFilters] = useState(options.initialFilters || {});
  const [sortKey, setSortKey] = useState(options.sortKey || null);
  const [sortAsc, setSortAsc] = useState(options.sortAsc !== false);

  const setDataSource = (newData) => {
    setData(Array.isArray(newData) ? newData : []);
  };

  const filteredData = useMemo(() => {
    let result = [...data];
    if (options.filterFn && typeof options.filterFn === 'function') {
      result = options.filterFn(result, filters);
    }
    if (sortKey && typeof sortKey === 'string') {
      result.sort((a, b) => {
        const av = a[sortKey] ?? '';
        const bv = b[sortKey] ?? '';
        const cmp = av > bv ? 1 : av < bv ? -1 : 0;
        return sortAsc ? cmp : -cmp;
      });
    }
    return result;
  }, [data, filters, sortKey, sortAsc, options.filterFn]);

  const setFilter = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const toggleSort = (key) => {
    if (sortKey === key) setSortAsc((a) => !a);
    else {
      setSortKey(key);
      setSortAsc(true);
    }
  };

  return {
    data: filteredData,
    setData: setDataSource,
    selectedRowId,
    setSelectedRowId,
    filters,
    setFilter,
    setFilters,
    sortKey,
    sortAsc,
    setSortKey,
    setSortAsc,
    toggleSort,
  };
}
