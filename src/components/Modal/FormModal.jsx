import React, { useState } from 'react';
import { Modal } from './Modal';

/**
 * Reusable form modal: tabs (optional), form body, Cancel + Save.
 * Use controlled inputs and pass initialValues for edit mode.
 * Validation structure: pass validate callback; do not implement full validation yet.
 */
export function FormModal({
  open,
  onClose,
  title,
  tabs,
  activeTabId,
  onTabChange,
  children,
  onSave,
  onCancel,
  saveLabel = '💾 Save',
  cancelLabel = 'Cancel',
  validate,
  size = 'lg',
  extraFooter,
}) {
  const [currentTab, setCurrentTab] = useState(activeTabId ?? (tabs?.[0]?.id));
  const [errors, setErrors] = useState({});

  const handleSave = () => {
    if (validate) {
      const errs = validate();
      if (errs && Object.keys(errs).length > 0) {
        setErrors(errs);
        return;
      }
    }
    setErrors({});
    onSave?.();
    onClose?.();
  };

  const handleCancel = () => {
    setErrors({});
    onCancel?.();
    onClose?.();
  };

  const tabId = activeTabId ?? currentTab;
  const setTab = onTabChange ?? setCurrentTab;

  const footer = (
    <>
      {extraFooter}
      <button type="button" className="dbtn py-1.5 px-[18px] text-xs cursor-pointer rounded-sm border border-[#999] bg-[#e8e8e8] hover:bg-[#d8d8d8]" onClick={handleCancel}>
        {cancelLabel}
      </button>
      <button type="button" className="dbtn primary py-1.5 px-[18px] text-xs cursor-pointer rounded-sm border border-ctm-green-dark bg-ctm-green text-white hover:bg-ctm-green-dark" onClick={handleSave}>
        {saveLabel}
      </button>
    </>
  );

  return (
    <Modal open={open} onClose={handleCancel} title={title} footer={footer} size={size}>
      {Array.isArray(tabs) && tabs.length > 0 && (
        <div className="dialog-tabs flex bg-ctm-green px-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setTab(tab.id)}
              className={`dialog-tab py-1.5 px-3.5 text-xs rounded-t cursor-pointer ${
                tabId === tab.id ? 'bg-[#f3f3f3] text-[#1a1a1a] font-semibold' : 'text-white/70 hover:bg-white/15 hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      )}
      {typeof children === 'function' ? children({ activeTabId: tabId, errors }) : children}
    </Modal>
  );
}
