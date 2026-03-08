import React, { useState } from 'react';

/**
 * Excel-like spreadsheet table. Column definitions drive headers and cell render.
 * columns: [{ id, label, letter?, sortKey?, render?: (row, rowIndex) => node, minWidth? }]
 * Supports inline editing when onCellEdit is provided.
 */
export function DataTable({
  columns,
  data,
  rowKey = 'id',
  selectedRowId,
  onSelectRow,
  onSort,
  sortKey,
  sortAsc,
  getRowClassName,
  pagination,
  onCellEdit,
}) {
  const [editingCell, setEditingCell] = useState(null); // { rowId, colId, draft }

  return (
    <div className="grid-container flex-1 overflow-auto relative bg-white">
      <table className="spreadsheet border-collapse w-full text-xs">
        <thead>
          <tr>
            <th className="row-num-header w-10 min-w-[40px] sticky left-0 z-[4] bg-[#f0f0f0] border border-[#d1d1d1] py-0.5 px-1.5 text-left font-semibold text-[11px] text-[#444] whitespace-nowrap cursor-default" />
            {columns.map((col, idx) => (
              <th
                key={col.id}
                onClick={col.sortKey != null ? () => onSort?.(col.sortKey) : undefined}
                className="min-w-[80px] sticky top-0 z-[3] bg-[#f0f0f0] border border-[#d1d1d1] py-0.5 px-1.5 text-left font-semibold text-[11px] text-[#444] whitespace-nowrap cursor-pointer user-select-none hover:bg-[#e0e8e0]"
                style={{ minWidth: col.minWidth }}
              >
                {col.letter != null && <span className="col-letter block text-[10px] text-[#888] font-normal">{col.letter}</span>}
                {col.label}
                {sortKey === (col.sortKey ?? col.id) && <span className="sort-arrow text-[9px] text-ctm-green ml-0.5">{sortAsc ? '▲' : '▼'}</span>}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, rowIndex) => {
            const rowId = row[rowKey];
            const isSelected = selectedRowId != null && rowId === selectedRowId;
            const isArchived = row.archived === true;
            return (
              <tr
                key={rowId ?? rowIndex}
                onClick={() => onSelectRow?.(row, rowId, rowIndex)}
                className={`cursor-pointer ${isArchived ? 'archived-row' : ''} ${isSelected ? 'selected' : ''} ${getRowClassName?.(row) ?? ''}`}
              >
                <td className="row-num w-10 min-w-[40px] bg-[#f0f0f0] border border-[#d1d1d1] text-center text-[#666] text-[11px] cursor-pointer user-select-none sticky left-0 z-[2] hover:bg-[#e8e8e8] even:bg-[#ebebeb]">
                  {rowIndex + 1}
                </td>
                {columns.map((col) => {
                  const isEditing = editingCell?.rowId === rowId && editingCell?.colId === col.id;
                  const rawValue = row[col.id];
                  const cellContent = col.render ? col.render(row, rowIndex) : (rawValue ?? '—');
                  const editable = onCellEdit && col.editable === true;
                  return (
                    <td
                      key={col.id}
                      className="border border-[#e0e0e0] py-0.5 px-1.5 h-[22px] whitespace-nowrap overflow-hidden text-ellipsis max-w-[220px] align-middle even:bg-[#f9faf9]"
                      style={{ maxWidth: col.minWidth ?? 220 }}
                      onDoubleClick={() => {
                        if (!editable) return;
                        const v = rawValue == null ? '' : String(rawValue);
                        setEditingCell({ rowId, colId: col.id, draft: v });
                      }}
                    >
                      {isEditing ? (
                        <input
                          autoFocus
                          className="toolbar-input"
                          style={{ height: 20 }}
                          value={editingCell.draft}
                          onChange={(e) => setEditingCell((s) => (s ? { ...s, draft: e.target.value } : s))}
                          onBlur={() => {
                            const draft = editingCell?.draft ?? '';
                            setEditingCell(null);
                            onCellEdit?.({ row, rowId, colId: col.id, value: draft });
                          }}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                              e.currentTarget.blur();
                            } else if (e.key === 'Escape') {
                              setEditingCell(null);
                            }
                          }}
                        />
                      ) : (
                        cellContent
                      )}
                    </td>
                  );
                })}
              </tr>
            );
          })}
        </tbody>
      </table>
      {pagination}
    </div>
  );
}
