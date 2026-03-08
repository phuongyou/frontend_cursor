import React from 'react';

/**
 * Reusable toolbar row: search, filters (label + select), primary action, record count.
 */
export function Toolbar({
  searchPlaceholder = 'Search…',
  searchValue,
  onSearchChange,
  filters = [],
  primaryLabel,
  onPrimaryClick,
  recordInfo,
  className = '',
}) {
  return (
    <div className={`toolbar-row bg-white border-b border-[#d1d1d1] py-1 px-2 flex items-center gap-1.5 flex-shrink-0 flex-wrap ${className}`}>
      <span className="toolbar-label text-[11px] text-[#666]">🔍</span>
      <input
        type="text"
        value={searchValue ?? ''}
        onChange={(e) => onSearchChange?.(e.target.value)}
        placeholder={searchPlaceholder}
        className="toolbar-input h-6 border border-[#ccc] rounded-sm px-1.5 text-xs outline-none focus:border-ctm-green w-[150px]"
      />
      {filters.map((f) => (
        <span key={f.id || f.label} className="flex items-center gap-1">
          <span className="toolbar-label text-[11px] text-[#666]">{f.label}:</span>
          <select
            value={f.value ?? ''}
            onChange={(e) => f.onChange?.(e.target.value)}
            className="toolbar-select h-6 border border-[#ccc] rounded-sm py-0 pl-1 pr-1 text-xs bg-white outline-none focus:border-ctm-green"
          >
            {f.options?.map((opt) => (
              <option key={opt.value ?? opt.label} value={opt.value ?? ''}>{opt.label}</option>
            ))}
          </select>
        </span>
      ))}
      {filters.length > 0 && <div className="toolbar-sep w-px h-5 bg-[#ddd] mx-0.5" />}
      {primaryLabel && (
        <button type="button" onClick={onPrimaryClick} className="toolbar-btn primary h-6 px-2.5 text-[11px] cursor-pointer border border-[#1a5c38] bg-ctm-green text-white rounded-sm hover:bg-ctm-green-dark">
          {primaryLabel}
        </button>
      )}
      <div className="flex-1" />
      {recordInfo != null && <span className="toolbar-info text-[11px] text-[#666]">{recordInfo}</span>}
    </div>
  );
}
