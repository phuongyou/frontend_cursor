/** Mock renewal tasks */

export const mockRenewalTasks = [
  { id: 1, client: 'American Leather', contract: 'MSA', srcType: 'Agreement', days: -312, priority: 'High', action: 'OVERDUE — Expired MSA. New MSA required before any new work. Leadership exemption granted — execute MSA immediately.', assign: 'J. Smith', due: '2024-01-01', status: 'Overdue', teamsAlert: true, escalation: 'CEO notified' },
  { id: 2, client: 'iTradeNetwork, Inc.', contract: 'SOW — ODA Support', srcType: 'SOW', days: -700, priority: 'High', action: 'OVERDUE — Expired SOW. Verify if engagement is closed. Archive if complete.', assign: 'Admin', due: '2023-01-01', status: 'Overdue', teamsAlert: true, escalation: 'Archived pending' },
  { id: 3, client: 'Atmos Energy Corporation', contract: 'Partnership', srcType: 'Agreement', days: 40, priority: 'High', action: 'Expiring in 40 days — execute new Partnership Agreement or formal renewal. Review revenue share terms.', assign: 'M. Davis', due: '2024-03-15', status: 'Open', teamsAlert: true, escalation: 'None' },
  { id: 4, client: 'Follett Higher Education Group', contract: 'MSA', srcType: 'Agreement', days: 88, priority: 'High', action: 'Expiring in 88 days — initiate renewal review. Review rate adjustments. Prepare amendment.', assign: 'J. Smith', due: '2024-05-01', status: 'Open', teamsAlert: false, escalation: 'None' },
  { id: 5, client: 'LA Metro', contract: 'SOW — Data Input', srcType: 'SOW', days: 127, priority: 'Medium', action: 'No signed SOW on file — obtain signed copy immediately or execute new SOW.', assign: '', due: '2024-06-01', status: 'Open', teamsAlert: false, escalation: 'None' },
  { id: 6, client: 'Capital Title of Texas', contract: 'Retainer SOW', srcType: 'SOW', days: null, priority: 'Medium', action: 'Pre-Sales Draft pending since 2024-01-08 — follow up with client for signature.', assign: 'M. Davis', due: '2024-03-01', status: 'Open', teamsAlert: false, escalation: 'None' },
];

