import React, { useMemo, useState } from 'react';
import { DataTable } from '../components/Table/DataTable';
import { mockVendorContacts } from '../mock';

export function VendorsPage({ onOpenVendorModal }) {
  const [q, setQ] = useState('');

  const rows = useMemo(() => {
    const ql = q.trim().toLowerCase();
    return mockVendorContacts.filter((v) => {
      if (!ql) return true;
      return (v.vendor || '').toLowerCase().includes(ql) || (v.product || '').toLowerCase().includes(ql);
    });
  }, [q]);

  const columns = useMemo(
    () => [
      { id: 'vendor', label: 'Vendor / Supplier', minWidth: 180 },
      { id: 'product', label: 'Product / Subscription', minWidth: 200 },
      { id: 'n1', label: 'Contact 1', minWidth: 140 },
      { id: 't1', label: 'Title', minWidth: 130 },
      { id: 'e1', label: 'Email', minWidth: 180 },
      { id: 'p1', label: 'Phone', minWidth: 130 },
      { id: 'n2', label: 'Contact 2', minWidth: 140 },
      { id: 't2', label: 'Title', minWidth: 130 },
      { id: 'e2', label: 'Email 2', minWidth: 180 },
      { id: 'n3', label: 'Contact 3', minWidth: 140 },
      { id: 'e3', label: 'Email 3', minWidth: 180 },
      { id: 'actions', label: 'Actions', minWidth: 110, render: () => <span className="cell-link">✏️</span> },
    ],
    []
  );

  return (
    <div className="grid-container" id="grid-vendors" style={{ display: '' }}>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          padding: '6px 12px',
          background: '#f5f0ff',
          borderBottom: '1px solid #c4b5fd',
          flexWrap: 'wrap',
        }}
      >
        <span className="toolbar-label">🔍</span>
        <input
          className="toolbar-input"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search vendor, product…"
          style={{ width: 180 }}
        />
        <button
          type="button"
          className="toolbar-btn primary"
          style={{ background: '#7c3aed' }}
          onClick={onOpenVendorModal}
        >
          + New Vendor Contact
        </button>
        <span className="toolbar-info" id="vc-info">
          {rows.length} records
        </span>
      </div>

      <DataTable columns={columns} data={rows} rowKey="id" />
    </div>
  );
}

export default function Vendors() {
  return <VendorsPage />;
}

