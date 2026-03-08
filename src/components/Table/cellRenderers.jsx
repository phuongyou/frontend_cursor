import React from 'react';
import { ragPill, daysTo, ragOf } from '../../utils/ragHelper';
import { fmtMoney, checkDisplay } from '../../utils/formatters';

export function RagPillCell({ exp, dur }) {
  const pill = ragPill(exp, dur);
  const ragClass = pill.rag === 'G' ? 'rag-G' : pill.rag === 'A' ? 'rag-A' : 'rag-R';
  return <span className={`rag-pill inline-block py-0.5 px-2 rounded-sm text-[11px] font-semibold ${ragClass}`}>{pill.label}</span>;
}

export function DaysLeftCell({ exp }) {
  const d = daysTo(exp);
  if (exp == null) return '—';
  const cls = d < 0 ? 'cell-red text-[#c00000] font-semibold' : d <= 180 ? 'cell-amber text-[#92600a] font-semibold' : 'cell-green text-[#1e6b45] font-semibold';
  return <span className={cls}>{d}d</span>;
}

export function CheckCross({ value }) {
  const ok = value === 'Yes' || value === true;
  return ok ? <span className="cell-check text-ctm-green text-[13px]">✔</span> : <span className="cell-cross text-[#c00000] text-[13px]">✗</span>;
}

export function WfBadge({ status }) {
  const map = {
    Draft: 'wf-draft bg-[#e5e7eb] text-[#374151]',
    'Pre-Sales Draft': 'wf-presales bg-[#fef9c3] text-[#854d0e] border border-[#fde047]',
    'Pending Client Signature': 'wf-pending bg-[#dbeafe] text-[#1e40af]',
    Executed: 'wf-executed bg-[#d4edd8] text-[#1e6b45]',
    Cancelled: 'wf-cancelled bg-[#fde8e8] text-[#9b1c1c]',
    Archived: 'wf-archived bg-[#f3f4f6] text-[#9ca3af] italic',
  };
  const c = map[status] || '';
  return <span className={`wf-badge inline-block py-0.5 px-2 rounded-sm text-[11px] font-semibold whitespace-nowrap ${c}`}>{status || '—'}</span>;
}

export function ApBadge({ status }) {
  const map = {
    Draft: 'ap-draft text-[#92600a] font-semibold',
    'Pending Internal': 'ap-pending text-[#1e40af] font-semibold',
    'Pending Client': 'ap-pending text-[#1e40af] font-semibold',
    Approved: 'ap-approved text-[#1e6b45] font-semibold',
    Rejected: 'ap-rejected text-[#9b1c1c] font-semibold',
  };
  const c = map[status] || '';
  return <span className={c}>{status || '—'}</span>;
}

export function CoBadge({ coNum }) {
  return <span className="co-badge bg-[#7c3aed] text-white py-0.5 px-1.5 rounded-sm text-[11px] font-bold">{coNum}</span>;
}

export function ExemptBadge() {
  return <span className="exempt-badge bg-[#fff7ed] text-[#c2410c] border border-[#fdba74] py-0.5 px-1.5 rounded-sm text-[11px] font-semibold">⚠ Exemption</span>;
}

export function ImpactCell({ value }) {
  if (value == null || value === 0) return '—';
  const pos = value > 0;
  const cls = pos ? 'impact-pos text-[#1e6b45] font-semibold' : 'impact-neg text-[#9b1c1c] font-semibold';
  return <span className={cls}>{(pos ? '+' : '') + fmtMoney(value)}</span>;
}
