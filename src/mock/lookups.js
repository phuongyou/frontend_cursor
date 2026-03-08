/** Lookup tables — normalized (replaces ENUM fields) */

export const businessUnits = [
  { id: 1, code: 'VNA', name: 'Viscosity North America', active: true },
  { id: 2, code: 'VT', name: 'Viscosity Technology', active: true },
];

export const linesOfBusiness = [
  { id: 1, code: 'INFRA', name: 'Infrastructure', active: true },
  { id: 2, code: 'DEV', name: 'Development', active: true },
  { id: 3, code: 'PM', name: 'Project Management', active: true },
  { id: 4, code: 'MS', name: 'Managed Services', active: true },
  { id: 5, code: 'CONSULT', name: 'Consulting', active: true },
  { id: 6, code: 'SUPPORT', name: 'Remote Support', active: true },
];

export const contractTypes = [
  { id: 1, code: 'MSA', name: 'Master Services Agreement', requiresInsurance: true, allowSOW: true },
  { id: 2, code: 'NDA', name: 'Non-Disclosure Agreement', requiresInsurance: false, allowSOW: false },
  { id: 3, code: 'PARTNER', name: 'Partnership Agreement', requiresInsurance: false, allowSOW: false },
  { id: 4, code: 'VAR', name: 'VAR Agreement', requiresInsurance: false, allowSOW: true },
  { id: 5, code: 'SUB', name: 'Subcontracting Agreement', requiresInsurance: true, allowSOW: true },
  { id: 6, code: 'AMEND', name: 'Amendment / Addendum', requiresInsurance: false, allowSOW: false },
];

export const sowTypes = [
  { id: 1, code: 'ASSESS', name: 'Assessment', requiresRenewal: false },
  { id: 2, code: 'STAFFAUG', name: 'Staff Augmentation', requiresRenewal: false },
  { id: 3, code: 'CONSULT', name: 'Consulting', requiresRenewal: false },
  { id: 4, code: 'PROSVC', name: 'Professional Services', requiresRenewal: false },
  { id: 5, code: 'MS', name: 'Managed Services', requiresRenewal: true },
  { id: 6, code: 'REMOTE', name: 'Remote Support', requiresRenewal: true },
  { id: 7, code: 'RETAINER', name: 'Retainer', requiresRenewal: true },
  { id: 8, code: 'TM', name: 'T&M', requiresRenewal: false },
  { id: 9, code: 'FIXED', name: 'Fixed Fee', requiresRenewal: false },
];

export const workflowStatuses = ['Draft', 'Pre-Sales Draft', 'Pending Client Signature', 'Executed', 'Cancelled', 'Archived'];
export const approvalStatuses = ['Draft', 'Pending Internal', 'Pending Client', 'Approved', 'Rejected'];
