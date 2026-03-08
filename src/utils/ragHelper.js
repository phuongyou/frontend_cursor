/** RAG (Red/Amber/Green) status helpers — matches HTML prototype logic */

const T = () => new Date();

export function daysTo(exp) {
  if (!exp) return null;
  return Math.floor((new Date(exp) - T()) / 86400000);
}

export function ragOf(exp, dur) {
  if (!exp || dur === 'ON-GOING' || dur === '—') return 'G';
  const n = daysTo(exp);
  return n < 0 ? 'R' : n <= 180 ? 'A' : 'G';
}

export function ragPill(exp, dur) {
  const r = ragOf(exp, dur);
  const n = daysTo(exp);
  if (r === 'G') return { label: '🟢 Active', rag: 'G', days: n };
  if (r === 'A') return { label: `🟡 Amber ${n}d`, rag: 'A', days: n };
  return { label: '🔴 Expired', rag: 'R', days: n };
}
