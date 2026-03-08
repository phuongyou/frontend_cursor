import React, { useMemo } from 'react';
import { DataTable } from '../components/Table/DataTable';
import { mockSubscriptions } from '../mock';
import { fmtMoney } from '../utils/formatters';
import { daysTo } from '../utils/ragHelper';

function DaysLeftSub({ end }) {
  const d = daysTo(end);
  if (d == null) return '—';
  if (d < 0) return <span className="cell-red">{Math.abs(d)}d ago</span>;
  if (d <= 90) return <span className="cell-amber">{d}d</span>;
  return <span className="cell-green">{d}d</span>;
}

export function SubscriptionsPage({ onOpenSubscriptionModal }) {
  const data = useMemo(() => mockSubscriptions.map((s, idx) => ({ id: idx + 1, ...s })), []);

  const columns = useMemo(
    () => [
      { id: 'client', label: 'Client', letter: 'A', minWidth: 200, render: (row) => <span className="cell-bold">{row.client}</span> },
      { id: 'type', label: 'Subscription Type', letter: 'B', minWidth: 150 },
      { id: 'details', label: 'Details', letter: 'C', minWidth: 180 },
      { id: 'biz', label: 'BU', letter: 'D', minWidth: 70 },
      { id: 'inv', label: 'Invoice #', letter: 'E', minWidth: 90, render: (row) => row.inv || '—' },
      { id: 'amount', label: 'Amount', letter: 'F', minWidth: 110, render: (row) => fmtMoney(row.amount) },
      { id: 'start', label: 'Start Date', letter: 'G', minWidth: 110, render: (row) => <span className="cell-mono">{row.start ?? '—'}</span> },
      { id: 'end', label: 'End Date', letter: 'H', minWidth: 110, render: (row) => <span className="cell-mono">{row.end ?? '—'}</span> },
      { id: 'daysLeft', label: 'Days Left', letter: 'I', minWidth: 90, render: (row) => <DaysLeftSub end={row.end} /> },
      { id: 'vendor', label: 'Vendor Contact', letter: 'J', minWidth: 200, render: (row) => <span style={{ fontSize: 11 }}>{row.vendor}</span> },
      { id: 'linkedSow', label: 'Linked SOW', letter: 'K', minWidth: 160, render: (row) => <span style={{ fontSize: 11 }}>{row.linkedSow || '—'}</span> },
      {
        id: 'payment',
        label: 'Payment',
        letter: 'L',
        minWidth: 90,
        render: (row) => {
          if (row.payment === 'PAID') return <span className="cell-green">PAID</span>;
          if (row.payment === 'VOID') return <span className="cell-gray">VOID</span>;
          return <span className="cell-amber">{row.payment}</span>;
        },
      },
      { id: 'renewal', label: 'Renewal', letter: 'M', minWidth: 150, render: (row) => <span className="cell-gray" style={{ fontSize: 11 }}>{row.renewal}</span> },
      { id: 'alertSent', label: 'Alert Sent', letter: 'N', minWidth: 90, render: (row) => (row.alertSent ? <span className="cell-check">✔ Sent</span> : '—') },
      { id: 'notes', label: 'Notes', letter: 'O', minWidth: 200, render: (row) => <span className="cell-gray" style={{ fontSize: 11 }}>{row.notes || '—'}</span> },
      { id: 'actions', label: 'Actions', letter: 'P', minWidth: 90, render: () => <span className="cell-link" onClick={onOpenSubscriptionModal}>✏️</span> },
    ],
    [onOpenSubscriptionModal]
  );

  return <DataTable columns={columns} data={data} rowKey="id" />;
}

export default function Subscriptions() {
  return <SubscriptionsPage />;
}

