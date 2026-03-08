function csvEscape(value) {
  const s = value == null ? '' : String(value);
  const escaped = s.replace(/"/g, '""');
  return `"${escaped}"`;
}

export function downloadCsv(filename, headers, rows) {
  const lines = [headers.map(csvEscape).join(','), ...rows.map((r) => r.map(csvEscape).join(','))];
  const csv = `\ufeff${lines.join('\n')}`; // UTF-8 BOM for Excel
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = filename;
  a.click();
  URL.revokeObjectURL(a.href);
}

