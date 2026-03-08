import React from 'react';

const TABS = [
  { id: 'agreements', label: 'Agreements', dotColor: '#1e6b45' },
  { id: 'clients', label: '🏢 Clients', dotColor: '#0e7490' },
  { id: 'sow', label: 'SOW', dotColor: '#2563eb' },
  { id: 'change-orders', label: 'Change Orders', dotColor: '#7c3aed' },
  { id: 'rate-history', label: 'Rate History', dotColor: '#217346' },
  { id: 'insurance', label: 'Insurance', dotColor: '#0891b2' },
  { id: 'subscriptions', label: 'Subscriptions', dotColor: '#0891b2' },
  { id: 'partnerships', label: 'Partnerships', dotColor: '#059669' },
  { id: 'renewals', label: '⚠ Renewals', dotColor: '#92600a' },
  { id: 'eligibility', label: 'Eligibility', dotColor: '#059669' },
  { id: 'contacts', label: 'Contacts', dotColor: '#6b7280' },
  { id: 'vendors', label: 'Vendor Contacts', dotColor: '#7c3aed' },
  { id: 'audit', label: 'Audit Log', dotColor: '#374151' },
  { id: 'pipeline', label: '📦 Pipeline', dotColor: '#1d4ed8' },
  { id: 'reports', label: '📊 Reports', dotColor: '#217346' },
  { id: 'flow', label: '🗺️ Flow', dotColor: '#7c3aed' },
  { id: 'settings', label: '⚙ Settings', dotColor: '#7c3aed' },
];

export function SheetTabs({ activeSheetId, onSelectSheet, recordCount, sheetName }) {
  return (
    <div className="sheet-tabs-bar">
      <div className="sheet-tabs">
        {TABS.map((tab) => (
          <div
            key={tab.id}
            className={`sheet-tab ${activeSheetId === tab.id ? 'active' : ''}`}
            onClick={() => onSelectSheet?.(tab.id)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && onSelectSheet?.(tab.id)}
            id={`stab-${tab.id}`}
          >
            <span className="tab-dot" style={{ background: tab.dotColor }} />
            {tab.label}
          </div>
        ))}
        <div className="sheet-tab-add">＋</div>
      </div>
      <div className="tab-scroll-info">
        <span id="status-count">{recordCount ?? '—'}</span>
        <span id="status-sheet-name">{sheetName ?? 'Agreements'}</span>
      </div>
    </div>
  );
}
