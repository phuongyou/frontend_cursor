import React, { useMemo } from 'react';
import { DataTable } from '../components/Table/DataTable';
import { mockInsurance } from '../mock';

function RagFromValue({ rag }) {
  const r = rag || 'G';
  const cls = r === 'G' ? 'rag-G' : r === 'A' ? 'rag-A' : 'rag-R';
  const label = r === 'G' ? '🟢 Active' : r === 'A' ? '🟡 Amber' : '🔴 Expired';
  return <span className={`rag-pill ${cls}`}>{label}</span>;
}

export function InsurancePage({ onOpenInsuranceModal }) {
  const columns = useMemo(
    () => [
      { id: 'client', label: 'Client', letter: 'A', minWidth: 200 },
      { id: 'type', label: 'Contract Type', letter: 'B', minWidth: 120 },
      { id: 'gl_a', label: 'GL Aggregate', letter: 'C', minWidth: 110 },
      { id: 'gl_o', label: 'GL Per Occ.', letter: 'D', minWidth: 110 },
      { id: 'wc', label: 'Workers Comp', letter: 'E', minWidth: 110 },
      { id: 'el', label: 'Employers Liab.', letter: 'F', minWidth: 120 },
      { id: 'umb', label: 'Umbrella Agg.', letter: 'G', minWidth: 110 },
      { id: 'cyber', label: 'Cyber Agg.', letter: 'H', minWidth: 100 },
      { id: 'eo', label: 'Prof. Liab. E&O', letter: 'I', minWidth: 130 },
      { id: 'auto', label: 'Auto CSL', letter: 'J', minWidth: 100 },
      { id: 'coi', label: 'COI Required', letter: 'K', minWidth: 100 },
      { id: 'waiver', label: 'Waiver Sub.', letter: 'L', minWidth: 100 },
      { id: 'tail', label: 'Tail Coverage', letter: 'M', minWidth: 100 },
      { id: 'rag', label: 'RAG', letter: 'N', minWidth: 110, render: (row) => <RagFromValue rag={row.rag} /> },
      { id: 'actions', label: 'Actions', letter: 'O', minWidth: 90, render: () => <span className="cell-link" onClick={onOpenInsuranceModal}>✏️</span> },
    ],
    [onOpenInsuranceModal]
  );

  return <DataTable columns={columns} data={mockInsurance.map((x, idx) => ({ id: idx + 1, ...x }))} rowKey="id" />;
}

export default function Insurance() {
  return <InsurancePage />;
}

