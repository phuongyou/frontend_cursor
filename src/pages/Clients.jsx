import React, { useMemo, useState } from 'react';
import { DataTable } from '../components/Table/DataTable';
import { mockClients, mockContracts, mockSows, mockContacts, businessUnits } from '../mock';

export function ClientsPage({ onOpenClientModal }) {
  const [q, setQ] = useState('');
  const [bu, setBu] = useState('');
  const [industry, setIndustry] = useState('');
  const [status, setStatus] = useState('');

  const industries = useMemo(
    () => Array.from(new Set(mockClients.map((c) => c.industry))).filter(Boolean),
    []
  );

  const filtered = useMemo(() => {
    const ql = q.trim().toLowerCase();
    return mockClients.filter((c) => {
      if (ql && !(c.name.toLowerCase().includes(ql) || (c.industry || '').toLowerCase().includes(ql))) return false;
      if (bu && String(c.bu) !== String(bu)) return false;
      if (industry && c.industry !== industry) return false;
      if (status && c.status !== status) return false;
      return true;
    });
  }, [q, bu, industry, status]);

  const rows = useMemo(() => {
    return filtered.map((cl) => {
      const agreements = mockContracts.filter((a) => a.client === cl.name);
      const activeSows = mockSows.filter((s) => s.client === cl.name && s.wf !== 'Archived');
      const contacts = mockContacts.filter((c) => c.client === cl.name);
      return {
        ...cl,
        buName: (businessUnits.find((b) => b.id === cl.bu) || {}).code ?? cl.bu,
        agreementsCount: agreements.length,
        activeSowsCount: activeSows.length,
        contactsCount: contacts.length,
      };
    });
  }, [filtered]);

  const columns = useMemo(
    () => [
      { id: 'name', label: 'Client Name', minWidth: 200 },
      { id: 'short', label: 'Short Name', minWidth: 140 },
      { id: 'industry', label: 'Industry', minWidth: 160 },
      { id: 'size', label: 'Size', minWidth: 110 },
      { id: 'buName', label: 'BU', minWidth: 70 },
      { id: 'am', label: 'Account Manager', minWidth: 140 },
      { id: 'status', label: 'Status', minWidth: 90 },
      { id: 'agreementsCount', label: 'Agreements', minWidth: 90 },
      { id: 'activeSowsCount', label: 'Active SOWs', minWidth: 90 },
      { id: 'contactsCount', label: 'Contacts', minWidth: 80 },
      { id: 'actions', label: 'Actions', minWidth: 110, render: () => <span className="cell-link">✏️</span> },
    ],
    []
  );

  return (
    <div className="grid-container" id="grid-clients" style={{ display: '' }}>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          padding: '6px 12px',
          background: '#e0f2fe',
          borderBottom: '1px solid #7dd3fc',
          flexWrap: 'wrap',
        }}
      >
        <span className="toolbar-label">🔍</span>
        <input
          className="toolbar-input"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search client, industry…"
          style={{ width: 160 }}
        />
        <span className="toolbar-label">BU</span>
        <select className="toolbar-select" value={bu} onChange={(e) => setBu(e.target.value)}>
          <option value="">All</option>
          {businessUnits.map((b) => (
            <option key={b.id} value={String(b.id)}>
              {b.name}
            </option>
          ))}
        </select>
        <span className="toolbar-label">Industry</span>
        <select className="toolbar-select" value={industry} onChange={(e) => setIndustry(e.target.value)}>
          <option value="">All</option>
          {industries.map((x) => (
            <option key={x} value={x}>
              {x}
            </option>
          ))}
        </select>
        <span className="toolbar-label">Status</span>
        <select className="toolbar-select" value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="">All</option>
          <option>Active</option>
          <option>Prospect</option>
          <option>Inactive</option>
        </select>
        <button type="button" className="toolbar-btn primary" onClick={onOpenClientModal}>
          + New Client
        </button>
        <span className="toolbar-info" id="cl-info">
          {rows.length} records
        </span>
      </div>

      <DataTable columns={columns} data={rows} rowKey="id" />
    </div>
  );
}

export default function Clients() {
  return <ClientsPage />;
}

