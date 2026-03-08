import React from 'react';

/**
 * Single form row: label (right-aligned) + control(s). Use with FormModal.
 */
export function FormRow({ label, required, hint, warn, children, className = '' }) {
  return (
    <tr className={className}>
      <td className="w-[170px] py-1 pr-2 pl-0 text-xs text-[#333] align-middle text-right font-medium whitespace-nowrap">
        {label}
        {required && ' *'}
      </td>
      <td className="py-0.5">
        {children}
        {hint && <span className="form-hint text-[11px] text-[#666] ml-2">{hint}</span>}
        {warn && <span className="form-warn text-[11px] text-[#92600a] ml-2">{warn}</span>}
      </td>
    </tr>
  );
}
