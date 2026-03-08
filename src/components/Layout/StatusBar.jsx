import React from 'react';

export function StatusBar({
  sheetName = 'Agreements',
  recordCount = '—',
  green = '—',
  amber = '—',
  red = '—',
  zoomPercent = 100,
  onZoomChange,
}) {
  return (
    <div className="status-bar">
      <span className="status-item">
        Sheet: <strong id="sb-sheet">{sheetName}</strong>
      </span>
      <span className="status-item">
        Records: <strong id="sb-rec">{recordCount}</strong>
      </span>
      <span className="status-item">
        Green: <strong id="sb-g" style={{ color: '#a8d5b5' }}>{green}</strong>
      </span>
      <span className="status-item">
        Amber: <strong id="sb-a" style={{ color: '#fdefc3' }}>{amber}</strong>
      </span>
      <span className="status-item">
        Red: <strong id="sb-r" style={{ color: '#fca5a5' }}>{red}</strong>
      </span>
      <div className="status-spacer" />
      <div className="zoom-control">
        <span>Zoom:</span>
        <input
          type="range"
          className="zoom-slider"
          min="80"
          max="140"
          value={zoomPercent}
          onChange={(e) => onZoomChange?.(Number(e.target.value))}
        />
        <span id="zoom-pct">{zoomPercent}%</span>
      </div>
    </div>
  );
}
