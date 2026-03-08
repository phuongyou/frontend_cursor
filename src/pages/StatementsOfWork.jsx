import React, { useState, useMemo } from 'react';
import { DataTable, Toolbar, Pagination } from '../components/Table';
import { usePagination } from '../hooks/usePagination';
import { mockSows } from '../mock';
import { businessUnits, sowTypes, workflowStatuses } from '../mock/lookups';
import { RagPillCell, DaysLeftCell, CheckCross, WfBadge, CoBadge, ImpactCell } from '../components/Table/cellRenderers';
import { fmtMoney } from '../utils/formatters';

const PAGE_SIZE = 25;
const coTotal = (sowId, changeOrders) => changeOrders.filter((co) => co.sowId === sowId).reduce((acc, co) => acc + (co.costImpact || 0), 0);

const SOW_COLUMNS = [
  { id: 'client', label: 'Client', letter: 'A', minWidth: 120 },
  { id: 'project', label: 'Project Name', letter: 'B', minWidth: 120 },
  { id: 'sowType', label: 'SOW Type', letter: 'C' },
  { id: 'biz', label: 'BU', letter: 'D' },
  { id: 'lob', label: 'LoB', letter: 'E' },
  { id: 'wf', label: 'Workflow', letter: 'F', minWidth: 100 },
  { id: 'eff', label: 'Effective', letter: 'H' },
  { id: 'exp', label: 'Expiration', letter: 'I' },
  { id: 'daysLeft', label: 'Days Left', letter: 'J' },
  { id: 'rag', label: 'RAG', letter: 'K' },
  { id: 'signed', label: 'Signed', letter: 'L' },
  { id: 'rate', label: 'Rate ($/hr)', letter: 'S' },
  { id: 'total', label: 'Total Budget', letter: 'T' },
  { id: 'coTotal', label: 'CO Total', letter: 'U' },
  { id: 'grandTotal', label: 'Grand Total', letter: 'V' },
  { id: 'actions', label: 'Actions', letter: 'AD', minWidth: 90 },
];

export function StatementsOfWorkPage({ changeOrders = [], onOpenSowModal, onOpenCoModal }) {
  const [search, setSearch] = useState('');
  const [filters, setFilters] = useState({ biz: '', sowType: '', wf: '', renewal: '' });
  const filtered = useMemo(() => {
    return mockSows.filter((s) => {
      const q = (search || '').toLowerCase();
      if (q && !(s.client || '').toLowerCase().includes(q) && !(s.project || '').toLowerCase().includes(q)) return false;
      if (filters.biz && s.biz !== filters.biz) return false;
      if (filters.sowType && s.sowType !== filters.sowType) return false;
      if (filters.wf && s.wf !== filters.wf) return false;
      if (filters.renewal && s.renewal !== filters.renewal) return false;
      return true;
    });
  }, [search, filters]);

  const pagination = usePagination(filtered, PAGE_SIZE);
  const { pageItems, totalItems, page, totalPages, startIndex, endIndex, hasNext, hasPrev, setPage } = pagination;

  const columns = useMemo(() => {
    return SOW_COLUMNS.map((col) => {
      if (col.id === 'daysLeft') return { ...col, render: (row) => <DaysLeftCell exp={row.exp} /> };
      if (col.id === 'rag') return { ...col, render: (row) => <RagPillCell exp={row.exp} dur={row.dur} /> };
      if (col.id === 'signed') return { ...col, render: (row) => <CheckCross value={row.signed} /> };
      if (col.id === 'wf') return { ...col, render: (row) => <WfBadge status={row.wf} /> };
      if (col.id === 'rate') return { ...col, render: (row) => row.rate != null ? <span className="font-semibold">${row.rate}/hr</span> : '—' };
      if (col.id === 'total') return { ...col, render: (row) => (row.total != null ? fmtMoney(row.total) : '—') };
      if (col.id === 'coTotal') return { ...col, render: (row) => <ImpactCell value={coTotal(row.id, changeOrders)} /> };
      if (col.id === 'grandTotal') {
        return {
          ...col,
          render: (row) => {
            const sum = coTotal(row.id, changeOrders);
            const gt = (row.total || 0) + sum;
            return gt > 0 ? <span className="font-semibold">{fmtMoney(gt)}</span> : '—';
          },
        };
      }
      if (col.id === 'actions') {
        return {
          ...col,
          render: (row) => (
            <span className="whitespace-nowrap">
              <button type="button" className="cell-link text-[#0563c1] underline cursor-pointer mr-1" onClick={(e) => { e.stopPropagation(); onOpenSowModal?.(row); }}>✏️</button>
              <button type="button" className="co-link text-[#7c3aed] underline text-[11px] cursor-pointer" onClick={(e) => { e.stopPropagation(); onOpenCoModal?.(); }}>+CO</button>
            </span>
          ),
        };
      }
      if (col.id === 'client') return { ...col, render: (row) => <span className="font-semibold">{row.client}</span> };
      return { ...col, render: (row) => (row[col.id] ?? '—') };
    });
  }, [changeOrders, onOpenSowModal, onOpenCoModal]);

  return (
    <>
      <Toolbar
        searchPlaceholder="Search client, project…"
        searchValue={search}
        onSearchChange={setSearch}
        filters={[
          { id: 'biz', label: 'BU', value: filters.biz, onChange: (v) => setFilters((f) => ({ ...f, biz: v })), options: [{ value: '', label: 'All' }, ...businessUnits.map((b) => ({ value: b.code, label: b.name }))] },
          { id: 'sowType', label: 'Type', value: filters.sowType, onChange: (v) => setFilters((f) => ({ ...f, sowType: v })), options: [{ value: '', label: 'All' }, ...sowTypes.map((s) => ({ value: s.name, label: s.name }))] },
          { id: 'wf', label: 'Status', value: filters.wf, onChange: (v) => setFilters((f) => ({ ...f, wf: v })), options: [{ value: '', label: 'All' }, ...workflowStatuses.map((s) => ({ value: s, label: s }))] },
          { id: 'renewal', label: 'Renewal', value: filters.renewal, onChange: (v) => setFilters((f) => ({ ...f, renewal: v })), options: [{ value: '', label: 'All' }, { value: 'Yes', label: 'Yes' }, { value: 'No', label: 'No' }] },
        ]}
        primaryLabel="+ New SOW"
        onPrimaryClick={() => onOpenSowModal?.()}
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

export default StatementsOfWorkPage;
