import React from 'react';

export function FormSection({ title, children }) {
  return (
    <>
      <div className="form-section-header text-[11px] font-bold text-white bg-ctm-green py-1 px-2 my-2 -mx-3 first:mt-[-12px]">
        {title}
      </div>
      {children}
    </>
  );
}
