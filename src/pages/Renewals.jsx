import React, { useMemo, useState } from 'react';
import { Toolbar } from '../components/Table/Toolbar';
import { DataTable } from '../components/Table/DataTable';
import { mockRenewalTasks } from '../mock';

function DaysRemainingCell({ days }) {
  if (days == null) return 'N/A';
  if (days < 0) return <span className="cell-red">{Math.abs(days)}d overdue</span>;
  if (days <= 90) return <span className="cell-amber">{days}d left</span>;
  return <span className="cell-green">{days}d</span>;
}

export function RenewalsPage({ onOpenRenewalModal }) {
  const [q, setQ] = useState('');
  const [priority, setPriority] = useState('');
  const [status, setStatus] = useState('');

  const rows = useMemo(() => {
    const ql = q.trim().toLowerCase();
    return mockRenewalTasks.filter((t) => {
      if (ql && !(`${t.client} ${t.contract} ${t.action}`.toLowerCase().includes(ql))) return false;
      if (priority && t.priority !== priority) return false;
      if (status && t.status !== status) return false;
      return true;
    });
  }, [q, priority, status]);

  const data = useMemo(() => rows.map((t, idx) => ({ id: t.id ?? idx + 1, __rowNum: idx + 1, ...t })), [rows]);

  const columns = useMemo(
    () => [
      {
        id: 'flag',
        label: '!',
        letter: 'A',
        minWidth: 24,
        render: (row) => <span style={{ display: 'block', background: row.status === 'Overdue' ? '#fde8e8' : '#fdefc3', width: 6, height: '100%' }} />,
      },
      { id: 'client', label: 'Client', letter: 'B', minWidth: 200, render: (row) => <span className="cell-bold">{row.client}</span> },
      { id: 'contract', label: 'Contract / SOW', letter: 'C', minWidth: 170 },
      { id: 'srcType', label: 'Source Type', letter: 'D', minWidth: 110 },
      { id: 'days', label: 'Days Remaining', letter: 'E', minWidth: 130, render: (row) => <DaysRemainingCell days={row.days} /> },
      { id: 'action', label: 'Required Action', letter: 'F', minWidth: 320, render: (row) => <span style={{ maxWidth: 260, fontSize: 11 }}>{row.action}</span> },
      { id: 'assign', label: 'Assigned To', letter: 'G', minWidth: 120, render: (row) => (row.assign ? row.assign : <span className="cell-gray">Unassigned</span>) },
      { id: 'due', label: 'Due Date', letter: 'H', minWidth: 110, render: (row) => <span className="cell-mono">{row.due}</span> },
      {
        id: 'status',
        label: 'Status',
        letter: 'I',
        minWidth: 110,
        render: (row) => (row.status === 'Overdue' ? <span className="cell-red">🔴 Overdue</span> : <span className="cell-amber">🟡 Open</span>),
      },
      { id: 'teamsAlert', label: 'Teams Alert', letter: 'J', minWidth: 90, render: (row) => (row.teamsAlert ? <span className="cell-check">✔ Sent</span> : <span className="cell-gray">—</span>) },
      { id: 'escalation', label: 'Escalation', letter: 'K', minWidth: 160, render: (row) => <span style={{ fontSize: 11 }}>{row.escalation || '—'}</span> },
      { id: 'actions', label: 'Actions', letter: 'L', minWidth: 110, render: () => <span className="cell-link" onClick={onOpenRenewalModal}>🔄 Action</span> },
    ],
    [onOpenRenewalModal]
  );

  return (
    <>
      <Toolbar
        searchPlaceholder="Search client…"
        searchValue={q}
        onSearchChange={setQ}
        filters={[
          { label: 'Priority', value: priority, onChange: setPriority, options: [{ value: '', label: 'All' }, { value: 'High', label: 'High' }, { value: 'Medium', label: 'Medium' }] },
          {
            label: 'Status',
            value: status,
            onChange: setStatus,
            options: [
              { value: '', label: 'All' },
              { value: 'Overdue', label: 'Overdue' },
              { value: 'Open', label: 'Open' },
              { value: 'In Progress', label: 'In Progress' },
              { value: 'Completed', label: 'Completed' },
            ],
          },
        ]}
        primaryLabel="+ New Task"
        onPrimaryClick={onOpenRenewalModal}
        recordInfo={`${rows.length} records`}
      />
      <DataTable columns={columns} data={data} rowKey="id" />
    </>
  );
}

export default function Renewals() {
  return <RenewalsPage />;
}

