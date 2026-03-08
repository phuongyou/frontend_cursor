import React from 'react';

const CELLS = [
  { key: 'green', valueKey: 'activeGreen', label: 'Active (Green)', colorClass: 's-green text-[#1e6b45]' },
  { key: 'amber', valueKey: 'expiringAmber', label: 'Expiring (Amber)', colorClass: 's-amber text-[#92600a]' },
  { key: 'red', valueKey: 'expiredRed', label: 'Expired (Red)', colorClass: 's-red text-[#c00000]' },
  { key: 'overdue', valueKey: 'tasksOverdue', label: 'Tasks Overdue', colorClass: 's-red text-[#c00000]' },
  { key: 'pipeline', valueKey: 'pipeline', label: 'Pre-Sales Drafts', colorClass: 's-blue text-[#1d4ed8]' },
  { key: 'unsigned', valueKey: 'sowUnsigned', label: 'SOW Unsigned', colorClass: 's-red text-[#c00000]' },
  { key: 'coi', valueKey: 'missingCoi', label: 'Missing COI', colorClass: 's-red text-[#c00000]' },
  { key: 'ongoing', valueKey: 'ongoing', label: 'ON-GOING', colorClass: '' },
];

export function SummaryRow({ counts = {}, onCellClick }) {
  const defaultCounts = {
    activeGreen: 24,
    expiringAmber: 3,
    expiredRed: 7,
    tasksOverdue: 2,
    pipeline: 2,
    sowUnsigned: 1,
    missingCoi: 2,
    ongoing: 14,
  };
  const c = { ...defaultCounts, ...counts };

  return (
    <div className="summary-row">
      {CELLS.map(({ key, valueKey, label, colorClass }) => (
        <div key={key} className="summary-cell" onClick={() => onCellClick?.(key)} role="button" tabIndex={0} onKeyDown={(e) => e.key === 'Enter' && onCellClick?.(key)}>
          <span className={`s-val ${colorClass}`}>{c[valueKey] ?? '—'}</span>
          <span className="s-label">{label}</span>
        </div>
      ))}
    </div>
  );
}
