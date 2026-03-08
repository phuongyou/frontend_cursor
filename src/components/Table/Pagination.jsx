import React from 'react';

export function Pagination({ page, totalPages, totalItems, startIndex, endIndex, onPageChange, hasNext, hasPrev }) {
  if (totalPages <= 1) return null;
  return (
    <div className="flex items-center gap-2 py-2 px-2 text-[11px] text-[#666] border-t border-[#d1d1d1] bg-white">
      <span>
        {startIndex}–{endIndex} of {totalItems}
      </span>
      <button
        type="button"
        disabled={!hasPrev}
        onClick={() => onPageChange(page - 1)}
        className="toolbar-btn px-2 py-1 border border-[#999] bg-[#e8e8e8] rounded-sm cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed hover:bg-[#d0d0d0]"
      >
        Previous
      </button>
      <span>
        Page {page} of {totalPages}
      </span>
      <button
        type="button"
        disabled={!hasNext}
        onClick={() => onPageChange(page + 1)}
        className="toolbar-btn px-2 py-1 border border-[#999] bg-[#e8e8e8] rounded-sm cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed hover:bg-[#d0d0d0]"
      >
        Next
      </button>
    </div>
  );
}
