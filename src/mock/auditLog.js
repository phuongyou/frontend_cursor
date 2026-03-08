/** Mock audit log */

export const mockAuditLog = [
  { ts: '2024-02-01 10:15', type: 'SOW Created', client: 'ABC Financial Services, LLC', desc: 'Pre-Sales Draft SOW created — DBA Consulting Retainer sent via email', old: '—', nw: 'Pre-Sales Draft', by: 'J. Smith' },
  { ts: '2024-01-20 14:30', type: 'Pre-Sales Draft Sent', client: 'Capital Title of Texas', desc: 'Retainer SOW sent via email — awaiting client response', old: 'Draft', nw: 'Pre-Sales Draft', by: 'M. Davis' },
  { ts: '2024-01-15 09:23', type: 'Agreement Created', client: 'ABC Financial Services, LLC', desc: 'MSA executed — VNA Business Unit', old: '—', nw: 'Active', by: 'Admin' },
  { ts: '2024-01-10 14:05', type: 'Status Changed', client: 'Atmos Energy Corporation', desc: 'Partnership RAG changed — approaching 180-day renewal window', old: 'Green', nw: 'Amber', by: 'System' },
  { ts: '2024-01-08 11:30', type: 'Renewal Task', client: 'Atmos Energy Corporation', desc: 'Renewal task created — Teams notification sent', old: '—', nw: 'Open', by: 'System' },
  { ts: '2023-12-20 08:45', type: 'Insurance Updated', client: 'Capital Title of Texas', desc: 'COI uploaded — waiver of subrogation confirmed', old: 'Pending', nw: 'Confirmed', by: 'Admin' },
  { ts: '2023-12-15 16:20', type: 'Status Changed', client: 'American Leather', desc: 'MSA RAG changed — Expired', old: 'Amber', nw: 'Red', by: 'System' },
  { ts: '2023-12-15 16:21', type: 'Leadership Exemption', client: 'American Leather', desc: 'Leadership exemption granted for ongoing work — CEO approved. Target new MSA: 2024-02-01.', old: 'Blocked', nw: 'Exemption Active', by: 'CEO' },
  { ts: '2023-12-01 10:00', type: 'CO Approved', client: 'ABC Fitness Solutions, LLC', desc: 'CO-001 approved and executed — scope extension +$25,000', old: 'Pending', nw: 'Approved', by: 'J. Smith' },
  { ts: '2023-11-01 10:10', type: 'Agreement Created', client: 'Accelario', desc: 'Partnership agreement created — redlines pending approval', old: '—', nw: 'Pending', by: 'Admin' },
  { ts: '2023-06-07 15:00', type: 'CO Created', client: 'ABC Fitness Solutions, LLC', desc: 'CO-001 Scope Extension — India Offshore DBA', old: '—', nw: 'Approved', by: 'Admin' },
  { ts: '2023-01-05 09:00', type: 'Work Started Without Signed SOW', client: 'LA Metro', desc: 'Work began with email authorization only — no signed SOW on file. Auth from D. Cruz on file.', old: '—', nw: 'Email Auth', by: 'M. Davis' },
];

