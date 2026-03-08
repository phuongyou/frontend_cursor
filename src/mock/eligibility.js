/** Mock eligibility */

export const mockEligibility = [
  { client: 'ABC Fitness Solutions, LLC', biz: 'VNA', msa: 'Active', msaExp: null, nda: 'Yes', signed: 'Yes', exemption: false, elig: 'Eligible', risk: null },
  { client: 'Atmos Energy Corporation', biz: 'VNA', msa: 'Expiring', msaExp: '2024-04-13', nda: 'Yes', signed: 'Yes', exemption: false, elig: 'Review', risk: 'Review — MSA expiring soon' },
  { client: 'Follett Higher Education Group', biz: 'VNA', msa: 'Expiring', msaExp: '2024-06-01', nda: 'Yes', signed: 'Yes', exemption: false, elig: 'Review', risk: 'Review — MSA expiring in 88 days' },
  { client: 'American Leather', biz: 'VNA', msa: 'Expired', msaExp: '2023-03-15', nda: 'No', signed: 'Yes', exemption: true, elig: 'Exemption', risk: '⚠ Leadership exemption active — MSA required ASAP' },
  { client: 'Gradkell Systems Inc', biz: 'VNA', msa: 'Active', msaExp: null, nda: 'No', signed: 'Yes', exemption: false, elig: 'Eligible', risk: null },
  { client: 'iTradeNetwork, Inc.', biz: 'VNA', msa: 'Expired', msaExp: '2022-05-15', nda: 'No', signed: 'Yes', exemption: false, elig: 'Blocked', risk: '❌ Expired — new MSA required before any engagement' },
  { client: 'Athenian Group', biz: 'VT', msa: 'Active', msaExp: null, nda: 'Yes', signed: 'Yes', exemption: false, elig: 'Eligible', risk: null },
  { client: 'Capital Title of Texas', biz: 'VT', msa: 'Active', msaExp: null, nda: 'No', signed: 'Yes', exemption: false, elig: 'Eligible', risk: null },
  { client: 'LA Metro', biz: 'VT', msa: 'None', msaExp: null, nda: 'No', signed: 'No', exemption: false, elig: 'Blocked', risk: '❌ No MSA, no signed SOW — formal auth on file only' },
  { client: 'Accelario', biz: 'VNA', msa: 'Pending', msaExp: null, nda: 'No', signed: 'No', exemption: false, elig: 'Review', risk: '⚠ Pending — redlines not yet approved' },
  { client: 'ABC Financial Services, LLC', biz: 'VNA', msa: 'Active', msaExp: null, nda: 'Yes', signed: 'Yes', exemption: false, elig: 'Eligible', risk: null },
];

