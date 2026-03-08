import React from 'react';

export function FormulaBar({ cellRef = 'A1', formulaValue = '', placeholder = 'Select a cell to view its value' }) {
  return (
    <div className="formula-bar">
      <div className="cell-ref" id="cell-ref">
        {cellRef}
      </div>
      <div className="fx">fx</div>
      <input
        type="text"
        readOnly
        value={formulaValue}
        placeholder={placeholder}
        className="formula-input"
        id="formula-input"
      />
    </div>
  );
}
