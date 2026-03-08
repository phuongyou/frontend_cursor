import React from 'react';

/**
 * Reusable modal overlay + dialog. Matches HTML prototype dialog styling.
 */
export function Modal({
  open,
  onClose,
  title,
  children,
  footer,
  size = 'md', // 'sm' | 'md' | 'lg' | 'xl'
}) {
  if (!open) return null;
  const sizeClass = {
    sm: 'dialog-sm max-w-[440px]',
    md: 'max-w-[680px]',
    lg: 'dialog-lg max-w-[900px]',
    xl: 'dialog-xl max-w-[1100px]',
  }[size] || 'max-w-[680px]';

  return (
    <div
      className="modal-overlay open fixed inset-0 bg-black/35 z-[1000] flex items-start justify-center pt-[50px]"
      onClick={(e) => e.target === e.currentTarget && onClose?.()}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div className={`dialog bg-[#f3f3f3] border border-[#999] shadow-lg w-[95vw] max-h-[88vh] overflow-hidden flex flex-col ${sizeClass}`} onClick={(e) => e.stopPropagation()}>
        <div className="dialog-titlebar bg-ctm-green text-white py-1.5 px-3 flex items-center user-select-none">
          <span id="modal-title" className="dialog-title text-[13px] font-semibold flex-1">{title}</span>
          <button type="button" className="dialog-close w-[22px] h-[22px] bg-white/15 border-0 text-white cursor-pointer flex items-center justify-center text-sm rounded-sm hover:bg-[#c42b1c]" onClick={onClose} aria-label="Close">✕</button>
        </div>
        <div className="dialog-body overflow-y-auto flex-1 p-0">
          {children}
        </div>
        {footer != null && (
          <div className="dialog-footer bg-[#e8e8e8] border-t border-[#c8c8c8] py-2 px-3 flex justify-end gap-1.5 items-center">
            {footer}
          </div>
        )}
      </div>
    </div>
  );
}
