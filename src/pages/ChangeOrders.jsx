import React, { useState, useMemo } from 'react';
import { DataTable, Toolbar, Pagination } from '../components/Table';
import { usePagination } from '../hooks/usePagination';
import { mockChangeOrders } from '../mock';
import { businessUnits } from '../mock/lookups';
import { approvalStatuses } from '../mock/lookups';
import { CheckCross, CoBadge, ApBadge, ImpactCell } from '../components/Table/cellRenderers';

const PAGE_SIZE = 25;

const CO_COLUMNS = [
  { id: 'coNum', label: 'CO #', letter: 'A', minWidth: 70 },
  { id: 'coName', label: 'CO Name', letter: 'B', minWidth: 120 },
  { id: 'sowName', label: 'Parent SOW', letter: 'C', minWidth: 120 },
  { id: 'client', label: 'Client', letter: 'D' },
  { id: 'biz', label: 'BU', letter: 'E' },
  { id: 'types', label: 'Change Types', letter: 'F', minWidth: 130 },
  { id: 'costImpact', label: 'Cost Impact ($)', letter: 'G' },
  { id: 'hours', label: 'Hours', letter: 'H' },
  { id: 'days', label: 'Days Ext.', letter: 'I' },
  { id: 'newExp', label: 'New Expiry', letter: 'J' },
  { id: 'approval', label: 'Approval', letter: 'K' },
  { id: 'approvedBy', label: 'Approved By', letter: 'L' },
  { id: 'signed', label: 'Signed', letter: 'M' },
  { id: 'sowTotalUpdated', label: 'SOW Total ✓', letter: 'N' },
  { id: 'sowExpUpdated', label: 'SOW Expiry ✓', letter: 'O' },
  { id: 'notes', label: 'Notes', letter: 'Q', minWidth: 130 },
  { id: 'actions', label: 'Actions', letter: 'R' },
];

export function ChangeOrdersPage({ onOpenCoModal }) {
  const [search, setSearch] = useState('');
  const [filters, setFilters] = useState({ approval: '', biz: '' });
  const filtered = useMemo(() => {
    return mockChangeOrders.filter((co) => {
      const q = (search || '').toLowerCase();
      if (q && !(co.client || '').toLowerCase().includes(q) && !(co.sowName || '').toLowerCase().includes(q)) return false;
      if (filters.approval && co.approval !== filters.approval) return false;
      if (filters.biz && co.biz !== filters.biz) return false;
      return true;
    });
  }, [search, filters]);

  const pagination = usePagination(filtered, PAGE_SIZE);
  const { pageItems, totalItems, page, totalPages, startIndex, endIndex, hasNext, hasPrev, setPage } = pagination;

  const columns = useMemo(() => {
    return CO_COLUMNS.map((col) => {
      if (col.id === 'coNum') return { ...col, render: (row) => <CoBadge coNum={row.coNum} /> };
      if (col.id === 'costImpact') return { ...col, render: (row) => <ImpactCell value={row.costImpact} /> };
      if (col.id === 'hours') return { ...col, render: (row) => (row.hours ? `+${row.hours}h` : '—') };
      if (col.id === 'days') return { ...col, render: (row) => (row.days ? `+${row.days}d` : '—') };
      if (col.id === 'approval') return { ...col, render: (row) => <ApBadge status={row.approval} /> };
      if (col.id === 'signed') return { ...col, render: (row) => <CheckCross value={row.signed} /> };
      if (col.id === 'sowTotalUpdated') return { ...col, render: (row) => row.sowTotalUpdated ? <span className="cell-check text-ctm-green text-[13px]">✔</span> : <span className="cell-red text-[#c00000] text-[13px]">⚠</span> };
      if (col.id === 'sowExpUpdated') return { ...col, render: (row) => (row.sowExpUpdated ? <span className="cell-check text-ctm-green text-[13px]">✔</span> : row.days > 0 ? <span className="cell-red text-[#c00000] text-[13px]">⚠</span> : '—') };
      if (col.id === 'notes') return { ...col, render: (row) => <span className="max-w-[130px] overflow-hidden text-ellipsis text-[11px] text-[#666] block" title={row.notes}>{row.notes || '—'}</span> };
      if (col.id === 'actions') {
        return {
          ...col,
          render: (row) => (
            <button type="button" className="cell-link text-[#0563c1] underline cursor-pointer" onClick={(e) => { e.stopPropagation(); onOpenCoModal?.(row); }}>✏️</button>
          ),
        };
      }
      if (col.id === 'coName') return { ...col, render: (row) => <span className="font-semibold">{row.coName}</span> };
      if (col.id === 'newExp') return { ...col, render: (row) => <span className="font-mono">{row.newExp || '—'}</span> };
      return { ...col, render: (row) => (row[col.id] ?? '—') };
    });
  }, [onOpenCoModal]);

  return (
    <>
      <Toolbar
        searchPlaceholder="Search client, SOW…"
        searchValue={search}
        onSearchChange={setSearch}
        filters={[
          { id: 'approval', label: 'Approval', value: filters.approval, onChange: (v) => setFilters((f) => ({ ...f, approval: v })), options: [{ value: '', label: 'All' }, ...approvalStatuses.map((s) => ({ value: s, label: s }))] },
          { id: 'biz', label: 'BU', value: filters.biz, onChange: (v) => setFilters((f) => ({ ...f, biz: v })), options: [{ value: '', label: 'All' }, ...businessUnits.map((b) => ({ value: b.code, label: b.name }))] },
        ]}
        primaryLabel="+ New CO"
        onPrimaryClick={() => onOpenCoModal?.()}
        recordInfo={`${filtered.length} records`}
      />
      <DataTable
        columns={columns}
        data={pageItems}
        rowKey="id"
        pagination={
          totalPages > 1 ? (
            <Pagination page={page} totalPages={totalPages} totalItems={totalItems} startIndex={startIndex} endIndex={endIndex} onPageChange={setPage} hasNext={hasNext} hasPrev={hasPrev} />
          ) : null
        }
      />
    </>
  );
}

export default ChangeOrdersPage;
