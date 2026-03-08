import React, { useMemo, useState } from 'react';
import { Toolbar } from '../components/Table/Toolbar';
import { DataTable } from '../components/Table/DataTable';
import { mockRateHistory } from '../mock';
import { fmtMoney } from '../utils/formatters';

export function RateHistoryPage({ onOpenRateModal }) {
  const [q, setQ] = useState('');
  const [type, setType] = useState('');

  const rows = useMemo(() => {
    const ql = q.trim().toLowerCase();
    return mockRateHistory.filter((r) => {
      if (ql) {
        const hay = `${r.client} ${r.sowRef} ${r.role}`.toLowerCase();
        if (!hay.includes(ql)) return false;
      }
      if (type && r.rateType !== type) return false;
      return true;
    });
  }, [q, type]);

  const columns = useMemo(
    () => [
      { id: 'client', label: 'Client', minWidth: 200 },
      { id: 'sowRef', label: 'SOW Ref', minWidth: 180 },
      { id: 'role', label: 'Role', minWidth: 170 },
      { id: 'rateType', label: 'Type', minWidth: 90 },
      { id: 'amount', label: 'Amount', minWidth: 110, render: (row) => fmtMoney(row.amount) },
      { id: 'prev', label: 'Prev', minWidth: 90, render: (row) => (row.prev == null ? '—' : fmtMoney(row.prev)) },
      { id: 'from', label: 'From', minWidth: 110, render: (row) => <span className="cell-mono">{row.from ?? '—'}</span> },
      { id: 'to', label: 'To', minWidth: 110, render: (row) => <span className="cell-mono">{row.to ?? '—'}</span> },
      { id: 'negotiatedBy', label: 'Negotiated By', minWidth: 130 },
      { id: 'approvedBy', label: 'Approved By', minWidth: 110 },
      { id: 'doc', label: 'Doc', minWidth: 160, render: (row) => <span className="cell-link">{row.doc ?? '—'}</span> },
      { id: 'notes', label: 'Notes', minWidth: 200 },
    ],
    []
  );

  return (
    <>
      <Toolbar
        searchPlaceholder="Search client, role…"
        searchValue={q}
        onSearchChange={setQ}
        filters={[
          {
            label: 'Type',
            value: type,
            onChange: setType,
            options: [
              { value: '', label: 'All' },
              { value: 'Hourly', label: 'Hourly' },
              { value: 'Daily', label: 'Daily' },
              { value: 'Monthly', label: 'Monthly' },
              { value: 'Fixed', label: 'Fixed' },
              { value: 'Blended', label: 'Blended' },
            ],
          },
        ]}
        primaryLabel="+ Add Rate"
        onPrimaryClick={onOpenRateModal}
      />
      <DataTable columns={columns} data={rows} rowKey="id" />
    </>
  );
}

export default function RateHistory() {
  return <RateHistoryPage />;
}

