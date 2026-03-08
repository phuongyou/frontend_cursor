import React from 'react';

const inputClass = 'w-full border border-[#999] py-0.5 px-1.5 text-xs font-inherit outline-none bg-white rounded-none h-6 focus:border-ctm-green focus:shadow-[0_0_0_1px_#217346_inset]';
const inputReadOnlyClass = inputClass + ' bg-[#e8f4f0] text-[#1e6b45] font-semibold';

export function FormInput({
  type = 'text',
  value,
  onChange,
  placeholder,
  readOnly,
  className = '',
  ...rest
}) {
  return (
    <input
      type={type}
      value={value ?? ''}
      onChange={(e) => onChange?.(e.target.value)}
      placeholder={placeholder}
      readOnly={readOnly}
      className={readOnly ? inputReadOnlyClass : inputClass + ' ' + className}
      {...rest}
    />
  );
}

export function FormSelect({ value, onChange, options, placeholder = 'Select…', className = '' }) {
  return (
    <select
      value={value ?? ''}
      onChange={(e) => onChange?.(e.target.value)}
      className={inputClass + ' ' + className}
    >
      <option value="">{placeholder}</option>
      {options?.map((opt) => (
        <option key={opt.value ?? opt.label} value={opt.value ?? ''}>{opt.label}</option>
      ))}
    </select>
  );
}

export function FormTextarea({ value, onChange, placeholder, rows = 3, className = '' }) {
  return (
    <textarea
      value={value ?? ''}
      onChange={(e) => onChange?.(e.target.value)}
      placeholder={placeholder}
      rows={rows}
      className={inputClass + ' h-14 resize-y ' + className}
    />
  );
}
