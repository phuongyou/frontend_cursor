import React, { useMemo } from 'react';
import { DataTable } from '../components/Table/DataTable';
import { mockPartnerships } from '../mock';
import { daysTo, ragPill, ragOf } from '../utils/ragHelper';

function DaysLeft({ exp }) {
  const d = daysTo(exp);
  if (d == null) return '—';
  if (d < 0) return <span className="cell-red">{Math.abs(d)}d ago</span>;
  if (d <= 180) return <span className="cell-amber">{d}d</span>;
  return <span className="cell-green">{d}d</span>;
}

function RagPillSpan({ exp }) {
  const p = ragPill(exp, exp ? '' : 'ON-GOING');
  const cls = p.rag === 'G' ? 'rag-G' : p.rag === 'A' ? 'rag-A' : 'rag-R';
  return <span className={`rag-pill ${cls}`}>{p.label}</span>;
}

export function PartnershipsPage({ onOpenPartnerModal }) {
  const data = useMemo(() => mockPartnerships.map((p, idx) => ({ id: idx + 1, ...p })), []);

  const columns = useMemo(
    () => [
      { id: 'company', label: 'Company', letter: 'A', minWidth: 220, render: (row) => <span className="cell-bold">{row.company}</span> },
      { id: 'type', label: 'Type', letter: 'B', minWidth: 110 },
      { id: 'biz', label: 'BU', letter: 'C', minWidth: 70 },
      { id: 'contact', label: 'Contact', letter: 'D', minWidth: 130 },
      { id: 'email', label: 'Email', letter: 'E', minWidth: 180, render: (row) => <span className="cell-link">{row.email}</span> },
      { id: 'file', label: 'File', letter: 'F', minWidth: 180, render: (row) => <span style={{ fontSize: 11, color: '#0563c1' }}>{row.file}</span> },
      { id: 'eff', label: 'Effective', letter: 'G', minWidth: 110, render: (row) => <span className="cell-mono">{row.eff || '—'}</span> },
      { id: 'exp', label: 'Expiration', letter: 'H', minWidth: 110, render: (row) => <span className="cell-mono">{row.exp || '—'}</span> },
      { id: 'daysLeft', label: 'Days Left', letter: 'I', minWidth: 90, render: (row) => <DaysLeft exp={row.exp} /> },
      { id: 'rag', label: 'RAG', letter: 'J', minWidth: 120, render: (row) => <RagPillSpan exp={row.exp} /> },
      { id: 'revShare', label: 'Rev Share', letter: 'K', minWidth: 90, render: (row) => (row.revShare != null ? `${row.revShare}%` : '—') },
      {
        id: 'status',
        label: 'Status',
        letter: 'L',
        minWidth: 90,
        render: (row) => (row.status === 'Active' ? <span className="cell-green">Active</span> : row.status === 'Pending' ? <span className="cell-amber">Pending</span> : <span className="cell-gray">Inactive</span>),
      },
      { id: 'lastEngaged', label: 'Last Engaged', letter: 'M', minWidth: 110, render: (row) => <span className="cell-mono">{row.lastEngaged || '—'}</span> },
      { id: 'notes', label: 'Notes', letter: 'N', minWidth: 220, render: (row) => <span className="cell-gray" style={{ fontSize: 11 }}>{row.notes || '—'}</span> },
      {
        id: 'actions',
        label: 'Actions',
        letter: 'O',
        minWidth: 110,
        render: (row) => (
          <>
            <span className="cell-link" onClick={onOpenPartnerModal}>✏️</span>
            {ragOf(row.exp, '') !== 'G' && <span className="cell-link" style={{ marginLeft: 6 }} onClick={onOpenPartnerModal}>🔄</span>}
          </>
        ),
      },
    ],
    [onOpenPartnerModal]
  );

  return <DataTable columns={columns} data={data} rowKey="id" />;
}

export default function Partnerships() {
  return <PartnershipsPage />;
}

