/** Formatting helpers — match HTML prototype display */

export function fmtMoney(v) {
  return v != null ? '$' + Number(v).toLocaleString() : '—';
}

export function fmtDate(v) {
  return v || '—';
}

export function checkDisplay(v) {
  return v === 'Yes';
}
