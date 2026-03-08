import React from 'react';

export function TitleBar({
  appName = '📊 Contract Manager v4.1.1',
  fileName = 'Viscosity_Master_Contracts_v4.1.clm',
  onToggleDarkMode,
}) {
  return (
    <div className="title-bar">
      <span className="app-name">{appName}</span>
      <span className="file-name">{fileName}</span>
      <div className="title-bar-spacer" />
      <button id="darkmode-btn" type="button" onClick={onToggleDarkMode}>
        🌙 Dark
      </button>
      <div className="win-btn">─</div>
      <div className="win-btn">□</div>
      <div className="win-btn close">✕</div>
    </div>
  );
}
