import React, { useState, useMemo, useCallback } from 'react';
import { DataTable, Toolbar, Pagination } from '../components/Table';
import { useTableData } from '../hooks/useTableData';
import { usePagination } from '../hooks/usePagination';
import { ragOf } from '../utils/ragHelper';
import { mockContracts } from '../mock';
import { businessUnits, contractTypes } from '../mock/lookups';
import { RagPillCell, DaysLeftCell, CheckCross, ExemptBadge } from '../components/Table/cellRenderers';
import { showToast } from '../utils/toast';

const PAGE_SIZE = 25;

const CONTRACT_COLUMNS = [
  { id: 'client', label: 'Client / Partner', letter: 'A', sortKey: 'client', minWidth: 140 },
  { id: 'contact', label: 'Contact', letter: 'B', sortKey: 'contact' },
  { id: 'biz', label: 'BU', letter: 'C', sortKey: 'biz' },
  { id: 'type', label: 'Type', letter: 'D', sortKey: 'type' },
  { id: 'eff', label: 'Effective', letter: 'E', minWidth: 100 },
  { id: 'exp', label: 'Expiration', letter: 'F', minWidth: 100 },
  { id: 'daysLeft', label: 'Days Left', letter: 'G', minWidth: 70 },
  { id: 'term', label: 'Term', letter: 'H' },
  { id: 'signed', label: 'Signed', letter: 'I' },
  { id: 'ds', label: 'DocuSign', letter: 'J' },
  { id: 'ins', label: 'Insurance', letter: 'K' },
  { id: 'rag', label: 'RAG', letter: 'L' },
  { id: 'exemption', label: 'Exemption', letter: 'M' },
  { id: 'archived', label: 'Archived', letter: 'N' },
  { id: 'notes', label: 'Notes', letter: 'O', minWidth: 150 },
  { id: 'actions', label: 'Actions', letter: 'P', minWidth: 100 },
];

function filterContracts(data, filters, showArchived) {
  return data.filter((c) => {
    if (!showArchived && c.archived) return false;
    const q = (filters.search || '').toLowerCase();
    if (q && !(c.client || '').toLowerCase().includes(q)) return false;
    if (filters.biz && c.biz !== filters.biz) return false;
    if (filters.type && c.type !== filters.type) return false;
    if (filters.rag && ragOf(c.exp, c.dur) !== filters.rag) return false;
    if (filters.exempt === '1' && !c.exemption) return false;
    return true;
  });
}

export function ContractsPage({
  onOpenAgreementModal,
  onOpenRenewalModal,
  onShowRenewalClause,
  showArchived = false,
  onFormulaChange,
}) {
  const [search, setSearch] = useState('');
  const [filters, setFilters] = useState({ biz: '', type: '', rag: '', exempt: '' });
  const { data: rawData, setData, selectedRowId, setSelectedRowId, sortKey, sortAsc, toggleSort } = useTableData(mockContracts);

  const handleArchive = useCallback(
    (row) => {
      const msg = row.archived
        ? `Unarchive "${row.client}"?\nRecord sẽ trở lại danh sách Active.`
        : `Archive "${row.client}"?\n\nRecord sẽ bị ẩn khỏi danh sách chính.\nVẫn giữ trong hệ thống (không xóa) — có thể xem lại bằng "Show Archived".\n\nDùng khi agreement đã hết hạn / không còn hoạt động.`;
      if (!window.confirm(msg)) return;
      setData((prev) =>
        prev.map((c) => (c.id === row.id ? { ...c, archived: !c.archived } : c))
      );
      showToast(
        row.archived
          ? `✅ "${row.client}" đã được unarchive.`
          : `🗄 "${row.client}" đã được archive. Dùng "Show Archived" để xem lại.`,
        row.archived ? 'green' : 'amber'
      );
    },
    [setData]
  );

  const filtered = useMemo(
    () => filterContracts(rawData, { ...filters, search }, showArchived),
    [rawData, filters, search, showArchived]
  );
  const sorted = useMemo(() => {
    let result = [...filtered];
    if (sortKey) {
      result.sort((a, b) => {
        const av = a[sortKey] ?? '';
        const bv = b[sortKey] ?? '';
        const cmp = av > bv ? 1 : av < bv ? -1 : 0;
        return sortAsc ? cmp : -cmp;
      });
    }
    return result;
  }, [filtered, sortKey, sortAsc]);

  const pagination = usePagination(sorted, PAGE_SIZE);
  const { pageItems, totalItems, page, totalPages, startIndex, endIndex, hasNext, hasPrev, setPage } = pagination;

  const columns = useMemo(() => {
    return CONTRACT_COLUMNS.map((col) => {
      if (col.id === 'daysLeft') {
        return { ...col, render: (row) => <DaysLeftCell exp={row.exp} /> };
      }
      if (col.id === 'rag') {
        return { ...col, render: (row) => <RagPillCell exp={row.exp} dur={row.dur} /> };
      }
      if (col.id === 'signed' || col.id === 'ds') {
        return { ...col, render: (row) => <CheckCross value={col.id === 'signed' ? row.signed : row.ds ? 'Yes' : null} /> };
      }
      if (col.id === 'ins') {
        return { ...col, render: (row) => row.ins === 'Yes' ? <span className="text-[#1d4ed8] font-semibold">Required</span> : '—' };
      }
      if (col.id === 'exemption') {
        return { ...col, render: (row) => row.exemption ? <ExemptBadge /> : '—' };
      }
      if (col.id === 'archived') {
        return { ...col, render: (row) => row.archived ? <span className="wf-badge wf-archived bg-[#f3f4f6] text-[#9ca3af] italic text-[11px] font-semibold py-0.5 px-2 rounded-sm">🗄 Yes</span> : '—' };
      }
      if (col.id === 'notes') {
        return { ...col, render: (row) => <span className="max-w-[150px] overflow-hidden text-ellipsis text-[#666] block" title={row.notes}>{row.notes || '—'}</span> };
      }
      if (col.id === 'actions') {
        return {
          ...col,
          render: (row) => {
            const canRenew = ragOf(row.exp, row.dur) !== 'G';
            return (
              <span className="whitespace-nowrap">
                <span
                  className="cell-link"
                  role="button"
                  tabIndex={0}
                  onClick={(e) => {
                    e.stopPropagation();
                    onOpenAgreementModal?.(row);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      e.stopPropagation();
                      onOpenAgreementModal?.(row);
                    }
                  }}
                >
                  ✏️
                </span>
                {row.renewalClause && (
                  <span
                    className="cell-link"
                    role="button"
                    tabIndex={0}
                    style={{ marginLeft: 4, color: '#92600a' }}
                    title="View renewal clause"
                    onClick={(e) => {
                      e.stopPropagation();
                      onShowRenewalClause?.(row.client, row.renewalClause);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        e.stopPropagation();
                        onShowRenewalClause?.(row.client, row.renewalClause);
                      }
                    }}
                  >
                    📋
                  </span>
                )}
                {canRenew && (
                  <span
                    className="cell-link"
                    role="button"
                    tabIndex={0}
                    style={{ marginLeft: 4 }}
                    title="Open renewal workflow"
                    onClick={(e) => {
                      e.stopPropagation();
                      onOpenRenewalModal?.(row.client);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        e.stopPropagation();
                        onOpenRenewalModal?.(row.client);
                      }
                    }}
                  >
                    🔄
                  </span>
                )}
                {row.archived ? (
                  <span
                    className="cell-link"
                    role="button"
                    tabIndex={0}
                    style={{ color: '#059669', marginLeft: 4 }}
                    title="Click để unarchive"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleArchive(row);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        e.stopPropagation();
                        handleArchive(row);
                      }
                    }}
                  >
                    ↩ Unarchive
                  </span>
                ) : (
                  <span
                    className="cell-link"
                    role="button"
                    tabIndex={0}
                    style={{ color: '#6b7280', marginLeft: 4 }}
                    title="Archive record này (ẩn khỏi danh sách chính, không xóa)"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleArchive(row);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        e.stopPropagation();
                        handleArchive(row);
                      }
                    }}
                  >
                    🗄 Archive
                  </span>
                )}
              </span>
            );
          },
        };
      }
      if (col.id === 'eff' || col.id === 'exp') {
        return { ...col, render: (row) => <span className="cell-mono font-mono">{row[col.id] || '—'}</span> };
      }
      if (col.id === 'client') {
        return { ...col, render: (row) => <span className="cell-bold font-semibold">{row.client}</span> };
      }
      return { ...col, render: (row) => row[col.id] ?? '—' };
    });
  }, [onOpenAgreementModal, onOpenRenewalModal, onShowRenewalClause, handleArchive]);

  const statusBarCounts = useMemo(() => {
    const active = rawData.filter((c) => !c.archived);
    return {
      records: filtered.length,
      green: active.filter((c) => ragOf(c.exp, c.dur) === 'G').length,
      amber: active.filter((c) => ragOf(c.exp, c.dur) === 'A').length,
      red: active.filter((c) => ragOf(c.exp, c.dur) === 'R').length,
    };
  }, [rawData, filtered]);

  return (
    <>
      <Toolbar
        searchPlaceholder="Search client…"
        searchValue={search}
        onSearchChange={setSearch}
        filters={[
          { id: 'biz', label: 'BU', value: filters.biz, onChange: (v) => setFilters((f) => ({ ...f, biz: v })), options: [{ value: '', label: 'All' }, ...businessUnits.map((b) => ({ value: b.code, label: b.name }))] },
          { id: 'type', label: 'Type', value: filters.type, onChange: (v) => setFilters((f) => ({ ...f, type: v })), options: [{ value: '', label: 'All' }, ...contractTypes.map((t) => ({ value: t.code, label: t.name }))] },
          { id: 'rag', label: 'RAG', value: filters.rag, onChange: (v) => setFilters((f) => ({ ...f, rag: v })), options: [{ value: '', label: 'All' }, { value: 'G', label: 'Green' }, { value: 'A', label: 'Amber' }, { value: 'R', label: 'Red' }] },
          { id: 'exempt', label: 'Exemption', value: filters.exempt, onChange: (v) => setFilters((f) => ({ ...f, exempt: v })), options: [{ value: '', label: 'All' }, { value: '1', label: 'Exemption Only' }] },
        ]}
        primaryLabel="+ New Agreement"
        onPrimaryClick={() => onOpenAgreementModal?.()}
        recordInfo={`${filtered.length} records`}
      />
      <DataTable
        columns={columns}
        data={pageItems}
        rowKey="id"
        selectedRowId={selectedRowId}
        onSelectRow={(row, id, rowIndex) => {
          setSelectedRowId(id);
          onFormulaChange?.({
            ref: `A${(rowIndex ?? 0) + 1}`,
            value: `${row.client} | ${row.type} | Eff: ${row.eff || '—'} | Exp: ${row.exp || row.dur || 'ON-GOING'}`,
          });
        }}
        onSort={toggleSort}
        sortKey={sortKey}
        sortAsc={sortAsc}
        getRowClassName={(row) => (row.archived ? 'archived-row' : '')}
        pagination={
          totalPages > 1 ? (
            <Pagination
              page={page}
              totalPages={totalPages}
              totalItems={totalItems}
              startIndex={startIndex}
              endIndex={endIndex}
              onPageChange={setPage}
              hasNext={hasNext}
              hasPrev={hasPrev}
            />
          ) : null
        }
      />
    </>
  );
}

export default ContractsPage;
