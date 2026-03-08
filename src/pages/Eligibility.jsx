import React, { useMemo } from 'react';
import { DataTable } from '../components/Table/DataTable';
import { mockEligibility } from '../mock';
import { CheckCross } from '../components/Table/cellRenderers';

function MsaStatus({ value }) {
  const cls =
    value === 'Active' ? 'cell-green' :
    value === 'Expiring' ? 'cell-amber' :
    value === 'Expired' ? 'cell-red' :
    value === 'None' ? 'cell-red' :
    value === 'Pending' ? 'cell-gray' : '';
  return <span className={cls}>{value}</span>;
}

function EligibilityCell({ value }) {
  if (value === 'Eligible') return <span className="cell-green">✅ Eligible</span>;
  if (value === 'Review') return <span className="cell-amber">⚠️ Review First</span>;
  if (value === 'Blocked') return <span className="cell-red">❌ Blocked</span>;
  if (value === 'Exemption') return <span className="exempt-badge">⚠ Exemption Active</span>;
  return value;
}

export function EligibilityPage({ onOpenRenewalModal, onOpenAgreementModal }) {
  const data = useMemo(() => mockEligibility.map((e, idx) => ({ id: idx + 1, ...e })), []);

  const columns = useMemo(
    () => [
      { id: 'client', label: 'Client', letter: 'A', minWidth: 220, render: (row) => <span className="cell-bold">{row.client}</span> },
      { id: 'biz', label: 'BU', letter: 'B', minWidth: 70 },
      { id: 'msa', label: 'MSA Status', letter: 'C', minWidth: 110, render: (row) => <MsaStatus value={row.msa} /> },
      { id: 'msaExp', label: 'MSA Expiration', letter: 'D', minWidth: 120, render: (row) => <span className="cell-mono">{row.msaExp || '—'}</span> },
      { id: 'nda', label: 'NDA on File', letter: 'E', minWidth: 90, render: (row) => <CheckCross value={row.nda} /> },
      { id: 'signed', label: 'Signed Copy', letter: 'F', minWidth: 90, render: (row) => <CheckCross value={row.signed} /> },
      { id: 'exemption', label: 'Leadership Exemption', letter: 'G', minWidth: 140, render: (row) => (row.exemption ? <span className="exempt-badge">⚠ Active</span> : '—') },
      { id: 'elig', label: 'Eligible for Work?', letter: 'H', minWidth: 150, render: (row) => <span className="cell-bold"><EligibilityCell value={row.elig} /></span> },
      { id: 'risk', label: 'Risk Flag', letter: 'I', minWidth: 260, render: (row) => (row.risk ? <span className="cell-amber" style={{ fontSize: 11, maxWidth: 200 }}>{row.risk}</span> : '—') },
      {
        id: 'action',
        label: 'Action Required',
        letter: 'J',
        minWidth: 160,
        render: (row) => {
          if (row.elig === 'Eligible') return '—';
          if (row.elig === 'Review') return <span className="cell-link" onClick={onOpenRenewalModal}>Start Renewal</span>;
          if (row.elig === 'Exemption') return <span className="cell-link" onClick={onOpenAgreementModal}>Execute MSA ASAP</span>;
          return <span className="cell-link" onClick={onOpenAgreementModal}>New MSA Required</span>;
        },
      },
    ],
    [onOpenRenewalModal, onOpenAgreementModal]
  );

  return <DataTable columns={columns} data={data} rowKey="id" />;
}

export default function Eligibility() {
  return <EligibilityPage />;
}

