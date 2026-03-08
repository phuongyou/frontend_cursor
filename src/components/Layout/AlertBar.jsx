import React, { useState } from 'react';

export function AlertBar({ variant = 'red', message, strongText, onClose, onClick, defaultVisible = true }) {
  const [visible, setVisible] = useState(defaultVisible);
  if (!visible) return null;
  const handleClose = (e) => {
    e.stopPropagation();
    setVisible(false);
    onClose?.();
  };

  return (
    <div className={`alert-bar ${variant}`} onClick={onClick} role="button" tabIndex={0} onKeyDown={(e) => e.key === 'Enter' && onClick?.()}>
      {variant === 'red' ? '🔴' : '⚠️'} <strong>{strongText}</strong> {message}
      <span className="alert-close" onClick={handleClose}>✕</span>
    </div>
  );
}
