import React, { useMemo, useState } from 'react';
import { Toolbar } from '../components/Table/Toolbar';
import { DataTable } from '../components/Table/DataTable';
import { mockAuditLog } from '../mock';

const EVENT_TYPES = [
  'Agreement Created',
  'Agreement Updated',
  'Status Changed',
  'Archived',
  'SOW Created',
  'Pre-Sales Draft Sent',
  'SOW Executed',
  'CO Created',
  'CO Approved',
  'Rate Updated',
  'Renewal Task',
  'Insurance Updated',
  'Leadership Exemption',
  'Work Started Without Signed SOW',
];

export function AuditLogPage() {
  const [q, setQ] = useState('');
  const [typ, setTyp] = useState('');

  const rows = useMemo(() => {
    const ql = q.trim().toLowerCase();
    return mockAuditLog
      .filter((a) => {
        if (ql && !(a.desc.toLowerCase().includes(ql) || a.client.toLowerCase().includes(ql))) return false;
        if (typ && a.type !== typ) return false;
        return true;
      })
      .map((a, idx) => ({ id: idx + 1, ...a }));
  }, [q, typ]);

  const columns = useMemo(
    () => [
      { id: 'ts', label: 'Timestamp', letter: 'A', minWidth: 150, render: (row) => <span className="cell-mono">{row.ts}</span> },
      { id: 'type', label: 'Event Type', letter: 'B', minWidth: 180 },
      { id: 'client', label: 'Client', letter: 'C', minWidth: 200 },
      { id: 'desc', label: 'Description', letter: 'D', minWidth: 360 },
      { id: 'old', label: 'Old Value', letter: 'E', minWidth: 140 },
      { id: 'nw', label: 'New Value', letter: 'F', minWidth: 160 },
      { id: 'by', label: 'Performed By', letter: 'G', minWidth: 130 },
    ],
    []
  );

  return (
    <>
      <Toolbar
        searchPlaceholder="Search…"
        searchValue={q}
        onSearchChange={setQ}
        filters={[
          {
            label: 'Event',
            value: typ,
            onChange: setTyp,
            options: [{ value: '', label: 'All' }, ...EVENT_TYPES.map((x) => ({ value: x, label: x }))],
          },
        ]}
        recordInfo={`${rows.length} records`}
      />
      <DataTable columns={columns} data={rows} rowKey="id" />
    </>
  );
}

export default function AuditLog() {
  return <AuditLogPage />;
}

