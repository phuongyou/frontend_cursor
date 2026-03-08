import React, { useEffect, useMemo, useState, useCallback } from 'react';
import { AppLayout } from './components/Layout';
import { ContractsPage } from './pages/Contracts';
import { StatementsOfWorkPage } from './pages/StatementsOfWork';
import { ChangeOrdersPage } from './pages/ChangeOrders';
import { ClientsPage } from './pages/Clients';
import { VendorsPage } from './pages/Vendors';
import { RateHistoryPage } from './pages/RateHistory';
import { InsurancePage } from './pages/Insurance';
import { SubscriptionsPage } from './pages/Subscriptions';
import { PartnershipsPage } from './pages/Partnerships';
import { RenewalsPage } from './pages/Renewals';
import { EligibilityPage } from './pages/Eligibility';
import { ContactsPage } from './pages/Contacts';
import { AuditLogPage } from './pages/AuditLog';
import { PipelinePage } from './pages/Pipeline';
import { ReportsPage } from './pages/Reports';
import { FlowPage } from './pages/Flow';
import { SettingsPage } from './pages/Settings';
import { FormModal, Modal } from './components/Modal';
import { FormSection, FormRow, FormInput, FormSelect, FormTextarea } from './components/Form';
import {
  mockAuditLog,
  mockChangeOrders,
  mockClients,
  mockClientContacts,
  mockContacts,
  mockEligibility,
  mockInsurance,
  mockPartnerships,
  mockRateHistory,
  mockRenewalTasks,
  mockSows,
  mockSubscriptions,
  mockVendorContacts,
  mockContracts,
} from './mock';
import { businessUnits, contractTypes, sowTypes, linesOfBusiness, workflowStatuses, approvalStatuses } from './mock/lookups';
import { daysTo, ragOf, ragPill } from './utils/ragHelper';
import { downloadCsv } from './utils/exportCsv';
import { showToast } from './utils/toast';

const SHEETS = {
  agreements: { id: 'agreements', name: 'Agreements' },
  clients: { id: 'clients', name: 'Clients' },
  sow: { id: 'sow', name: 'SOW' },
  'change-orders': { id: 'change-orders', name: 'Change Orders' },
  'rate-history': { id: 'rate-history', name: 'Rate History' },
  insurance: { id: 'insurance', name: 'Insurance' },
  subscriptions: { id: 'subscriptions', name: 'Subscriptions' },
  partnerships: { id: 'partnerships', name: 'Partnerships' },
  renewals: { id: 'renewals', name: 'Renewals' },
  eligibility: { id: 'eligibility', name: 'Eligibility' },
  contacts: { id: 'contacts', name: 'Contacts' },
  vendors: { id: 'vendors', name: 'Vendor Contacts' },
  audit: { id: 'audit', name: 'Audit Log' },
  pipeline: { id: 'pipeline', name: 'Pipeline' },
  reports: { id: 'reports', name: 'Reports' },
  flow: { id: 'flow', name: 'Flow' },
  settings: { id: 'settings', name: 'Settings' },
};

export default function App() {
  const [activeSheetId, setActiveSheetId] = useState('agreements');
  const [formulaValue, setFormulaValue] = useState('');
  const [formulaRef, setFormulaRef] = useState('A1');
  const [zoomPercent, setZoomPercent] = useState(100);
  const [recordCount, setRecordCount] = useState(mockContracts.length);
  const [statusBarCounts, setStatusBarCounts] = useState({ records: mockContracts.length, green: 24, amber: 3, red: 7 });
  const [isDark, setIsDark] = useState(false);
  const [showArchived, setShowArchived] = useState(false);

  const [agreementModalOpen, setAgreementModalOpen] = useState(false);
  const [sowModalOpen, setSowModalOpen] = useState(false);
  const [coModalOpen, setCoModalOpen] = useState(false);
  const [checkModalOpen, setCheckModalOpen] = useState(false);
  const [rateModalOpen, setRateModalOpen] = useState(false);
  const [renewalModalOpen, setRenewalModalOpen] = useState(false);
  const [renewalClient, setRenewalClient] = useState('');
  const [renewalClauseModalOpen, setRenewalClauseModalOpen] = useState(false);
  const [renewalClauseContent, setRenewalClauseContent] = useState({ client: '', clause: '' });
  const [subscriptionModalOpen, setSubscriptionModalOpen] = useState(false);
  const [partnerModalOpen, setPartnerModalOpen] = useState(false);
  const [editingAgreement, setEditingAgreement] = useState(null);
  const [editingSow, setEditingSow] = useState(null);
  const [editingCo, setEditingCo] = useState(null);
  const [checkClient, setCheckClient] = useState('');
  const [checkType, setCheckType] = useState('');
  const [agClient, setAgClient] = useState('');
  const [agEff, setAgEff] = useState('');
  const [agDur, setAgDur] = useState('ON-GOING');
  const [agInsRequired, setAgInsRequired] = useState(false);

  const [sowClient, setSowClient] = useState('');
  const [sowProject, setSowProject] = useState('');
  const [sowType, setSowType] = useState('');
  const [sowBiz, setSowBiz] = useState('');
  const [sowLob, setSowLob] = useState('');
  const [sowWf, setSowWf] = useState('');

  const agExp = useMemo(() => {
    if (!agEff) return '';
    if (!agDur || agDur === 'ON-GOING' || agDur === '—') return '';
    const months = Number(agDur);
    if (!Number.isFinite(months)) return '';
    const d = new Date(`${agEff}T00:00:00`);
    if (Number.isNaN(d.getTime())) return '';
    d.setMonth(d.getMonth() + months);
    return d.toISOString().slice(0, 10);
  }, [agEff, agDur]);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
  }, [isDark]);

  useEffect(() => {
    document.body.style.zoom = `${zoomPercent}%`;
  }, [zoomPercent]);

  useEffect(() => {
    if (activeSheetId === 'agreements') {
      const list = showArchived ? mockContracts : mockContracts.filter((c) => !c.archived);
      const g = mockContracts.filter((c) => !c.archived && ragOf(c.exp, c.dur) === 'G').length;
      const a = mockContracts.filter((c) => !c.archived && ragOf(c.exp, c.dur) === 'A').length;
      const r = mockContracts.filter((c) => !c.archived && ragOf(c.exp, c.dur) === 'R').length;
      setRecordCount(list.length);
      setStatusBarCounts({ records: list.length, green: g, amber: a, red: r });
      return;
    }
    if (activeSheetId === 'sow') {
      const list = mockSows;
      const g = list.filter((s) => s.wf !== 'Archived' && ragOf(s.exp, s.dur) === 'G').length;
      const a = list.filter((s) => s.wf !== 'Archived' && ragOf(s.exp, s.dur) === 'A').length;
      const r = list.filter((s) => s.wf !== 'Archived' && ragOf(s.exp, s.dur) === 'R').length;
      setRecordCount(list.length);
      setStatusBarCounts({ records: list.length, green: g, amber: a, red: r });
      return;
    }
    if (activeSheetId === 'change-orders') {
      setRecordCount(mockChangeOrders.length);
      setStatusBarCounts({ records: mockChangeOrders.length, green: '—', amber: '—', red: '—' });
      return;
    }
    const map = {
      clients: mockClients.length,
      vendors: mockVendorContacts.length,
      'rate-history': mockRateHistory.length,
      insurance: mockInsurance.length,
      subscriptions: mockSubscriptions.length,
      partnerships: mockPartnerships.length,
      renewals: mockRenewalTasks.length,
      eligibility: mockEligibility.length,
      contacts: mockClientContacts.length,
      audit: mockAuditLog.length,
      pipeline: '—',
      reports: '—',
      flow: '—',
      settings: '—',
    };
    const fallback = map[activeSheetId] ?? '—';
    setRecordCount(fallback);
    setStatusBarCounts({ records: fallback, green: '—', amber: '—', red: '—' });
  }, [activeSheetId, showArchived]);

  const openAgreementModal = useCallback((row) => {
    setEditingAgreement(row ?? null);
    setAgClient(row?.client || '');
    setAgEff(row?.eff || '');
    setAgDur(row?.dur || 'ON-GOING');
    setAgreementModalOpen(true);
  }, []);
  const openSowModal = useCallback((row) => {
    setEditingSow(row ?? null);
    setSowClient(row?.client || '');
    setSowProject(row?.project || '');
    setSowType(row?.sowType || '');
    setSowBiz(row?.biz || '');
    setSowLob(row?.lob || '');
    setSowWf(row?.wf || '');
    setSowModalOpen(true);
  }, []);
  const openCoModal = useCallback((row) => {
    setEditingCo(row ?? null);
    setCoModalOpen(true);
  }, []);

  const sheetName = SHEETS[activeSheetId]?.name ?? 'Agreements';
  const summaryCounts = { activeGreen: 24, expiringAmber: 3, expiredRed: 7, tasksOverdue: 2, pipeline: 2, sowUnsigned: 1, missingCoi: 2, ongoing: 14 };

  const showSheet = useCallback((sheetId) => {
    if (!sheetId) return;
    setActiveSheetId(sheetId);
    setFormulaRef('A1');
    setFormulaValue('');
  }, []);

  const handleSummaryClick = useCallback(
    (key) => {
      if (key === 'overdue') return showSheet('renewals');
      if (key === 'pipeline') return showSheet('pipeline');
      if (key === 'unsigned') return showSheet('sow');
      if (key === 'coi') return showSheet('insurance');
      return showSheet('agreements');
    },
    [showSheet]
  );

  const renderSheet = () => {
    switch (activeSheetId) {
      case 'agreements':
        return (
          <ContractsPage
            onOpenAgreementModal={openAgreementModal}
            onOpenRenewalModal={(client) => {
              setRenewalClient(client ?? '');
              setRenewalModalOpen(true);
            }}
            onShowRenewalClause={(client, clause) => {
              setRenewalClauseContent({ client: client ?? '', clause: clause ?? '' });
              setRenewalClauseModalOpen(true);
            }}
            showArchived={showArchived}
            onFormulaChange={({ ref, value }) => {
              setFormulaRef(ref);
              setFormulaValue(value);
            }}
          />
        );
      case 'clients':
        return <ClientsPage onOpenClientModal={() => {}} />;
      case 'vendors':
        return <VendorsPage onOpenVendorModal={() => {}} />;
      case 'sow':
        return <StatementsOfWorkPage changeOrders={mockChangeOrders} onOpenSowModal={openSowModal} onOpenCoModal={openCoModal} />;
      case 'change-orders':
        return <ChangeOrdersPage onOpenCoModal={openCoModal} />;
      case 'rate-history':
        return <RateHistoryPage onOpenRateModal={() => setRateModalOpen(true)} />;
      case 'insurance':
        return <InsurancePage onOpenInsuranceModal={() => {}} />;
      case 'subscriptions':
        return <SubscriptionsPage onOpenSubscriptionModal={() => setSubscriptionModalOpen(true)} />;
      case 'partnerships':
        return <PartnershipsPage onOpenPartnerModal={() => setPartnerModalOpen(true)} />;
      case 'renewals':
        return <RenewalsPage onOpenRenewalModal={() => setRenewalModalOpen(true)} />;
      case 'eligibility':
        return <EligibilityPage onOpenRenewalModal={() => setRenewalModalOpen(true)} onOpenAgreementModal={() => setAgreementModalOpen(true)} />;
      case 'contacts':
        return <ContactsPage onOpenContactModal={() => {}} />;
      case 'audit':
        return <AuditLogPage />;
      case 'pipeline':
        return <PipelinePage onOpenSowModal={() => setSowModalOpen(true)} />;
      case 'reports':
        return <ReportsPage />;
      case 'flow':
        return <FlowPage />;
      case 'settings':
        return <SettingsPage />;
      default:
        return <ContractsPage onOpenAgreementModal={openAgreementModal} showArchived={showArchived} />;
    }
  };

  return (
    <AppLayout
      formulaBarRef={formulaRef}
      formulaValue={formulaValue}
      summaryCounts={summaryCounts}
      activeSheetId={activeSheetId}
      onSelectSheet={setActiveSheetId}
      onSummaryCellClick={handleSummaryClick}
      recordCount={recordCount}
      sheetName={sheetName}
      statusBarCounts={statusBarCounts}
      zoomPercent={zoomPercent}
      onZoomChange={setZoomPercent}
      onToggleDarkMode={() => setIsDark((v) => !v)}
      onOpenAgreement={() => openAgreementModal()}
      onOpenSow={() => openSowModal()}
      onOpenCo={() => openCoModal()}
      onOpenAgreementCheck={() => setCheckModalOpen(true)}
      onOpenSubscription={() => setSubscriptionModalOpen(true)}
      onOpenRate={() => setRateModalOpen(true)}
      onOpenRenewal={() => setRenewalModalOpen(true)}
      onOpenPartner={() => setPartnerModalOpen(true)}
      onShowSheet={showSheet}
      onExportCsv={() => {
        const cols = ['Client', 'BU', 'Type', 'Effective', 'Expiration', 'Term', 'Signed', 'RAG', 'Exemption', 'Archived', 'Notes'];
        const rows = mockContracts.map((c) => {
          const r = ragOf(c.exp, c.dur);
          const ragLabel = r === 'G' ? 'Active' : r === 'A' ? 'Amber' : 'Expired';
          return [
            c.client,
            c.biz,
            c.type,
            c.eff || '',
            c.exp || '',
            c.dur,
            c.signed,
            ragLabel,
            c.exemption ? 'Yes' : '',
            c.archived ? 'Yes' : '',
            c.notes || '',
          ];
        });
        downloadCsv('contracts_v4.csv', cols, rows);
      }}
      onToggleArchived={() =>
        setShowArchived((v) => {
          const next = !v;
          const archivedCount = mockContracts.filter((c) => c.archived).length;
          showToast(
            next ? `🗄 Đang hiển thị ${archivedCount} record đã archive (mờ, chữ nghiêng).` : '✅ Đã ẩn các record archived.',
            next ? 'amber' : 'green'
          );
          return next;
        })
      }
      showArchived={showArchived}
    >
      {renderSheet()}

      {/* Agreement Create/Edit Modal — Basic Info tab only for example */}
      <FormModal
        open={agreementModalOpen}
        onClose={() => setAgreementModalOpen(false)}
        title="📋 New / Edit Agreement"
        tabs={[
          { id: 'basic', label: 'Basic Info' },
          { id: 'dates', label: 'Dates & Terms' },
          { id: 'insurance', label: 'Insurance' },
          { id: 'termination', label: 'Termination' },
          { id: 'exemption', label: 'Exemption' },
          { id: 'doc', label: 'Document' },
        ]}
        size="lg"
        onSave={() => { /* mock save */ setAgreementModalOpen(false); }}
        saveLabel="💾 Save"
      >
        {({ activeTabId }) => (
          <div className="p-3">
            {activeTabId === 'basic' && (
              <>
                <FormSection title="Client & Agreement" />
                <table className="form-table w-full border-collapse">
                  <tbody>
                    <FormRow label="Client / Partner" required>
                      <FormInput placeholder="Company name" value={agClient} onChange={(v) => setAgClient(v)} />
                    </FormRow>
                    <tr>
                      <td colSpan={2}>
                        <div style={{ marginLeft: 170, padding: '2px 0', fontSize: 11 }}>
                          {agClient.trim().length >= 3 && (() => {
                            const m = mockContracts.filter((c) => !c.archived && c.client.toLowerCase().includes(agClient.trim().toLowerCase()));
                            if (!m.length) return null;
                            const active = m.filter((c) => ragOf(c.exp, c.dur) === 'G');
                            return active.length ? (
                              <span className="form-ok">✔ Active {active[0].type} found ({active[0].biz}) — consider using existing agreement</span>
                            ) : (
                              <span className="form-warn">⚠ Existing agreement found but expired/expiring — review before creating new</span>
                            );
                          })()}
                        </div>
                      </td>
                    </tr>
                    <FormRow label="Authorized Signer" required>
                      <FormInput placeholder="Full name" />
                    </FormRow>
                    <FormRow label="Business Unit" required>
                      <FormSelect options={businessUnits.map((b) => ({ value: b.code, label: b.name }))} placeholder="Select…" />
                    </FormRow>
                    <FormRow label="Contract Type" required>
                      <FormSelect options={contractTypes.map((t) => ({ value: t.code, label: t.name }))} placeholder="Select…" />
                    </FormRow>
                    <FormRow label="Description">
                      <FormInput placeholder="e.g. Master Services Agreement" />
                    </FormRow>
                  </tbody>
                </table>
              </>
            )}
            {activeTabId === 'dates' && (
              <>
                <FormSection title="Term Calculation" />
                <table className="form-table w-full border-collapse">
                  <tbody>
                    <FormRow label="Effective Date" required>
                      <FormInput type="date" value={agEff} onChange={(v) => setAgEff(v)} />
                    </FormRow>
                    <FormRow label="Duration (months)">
                      <FormSelect
                        value={agDur}
                        onChange={(v) => setAgDur(v)}
                        options={[
                          { value: 'ON-GOING', label: 'ON-GOING' },
                          { value: '12', label: '12' },
                          { value: '18', label: '18' },
                          { value: '24', label: '24' },
                          { value: '36', label: '36' },
                          { value: '60', label: '60' },
                        ]}
                      />
                    </FormRow>
                    <FormRow label="Expiration Date">
                      <FormInput readOnly className="field-auto" value={agExp} />
                    </FormRow>
                  </tbody>
                </table>
              </>
            )}
            {activeTabId === 'insurance' && (
              <>
                <FormSection title="Insurance Settings" />
                <table className="form-table w-full border-collapse">
                  <tbody>
                    <FormRow label="Insurance Required?">
                      <div className="toggle-row">
                        <div className={`toggle ${agInsRequired ? 'on' : ''}`} onClick={() => setAgInsRequired((v) => !v)} role="button" tabIndex={0} />
                        <span>{agInsRequired ? 'Yes' : 'No'}</span>
                        <span id="ins-nda-note" className="form-warn" />
                      </div>
                    </FormRow>
                    <FormRow label="COI Required?"><FormSelect options={[{ value: 'No', label: 'No' }, { value: 'Yes', label: 'Yes' }]} /></FormRow>
                    <FormRow label="Waiver of Subrogation?"><FormSelect options={[{ value: 'No', label: 'No' }, { value: 'Yes', label: 'Yes' }]} /></FormRow>
                    <FormRow label="Tail Coverage Required?"><FormSelect options={[{ value: 'No', label: 'No' }, { value: 'Yes', label: 'Yes' }]} /></FormRow>
                  </tbody>
                </table>
                <FormSection title="Coverage Limits" />
                <div className="ins-grid">
                  <div className="ins-row"><span className="ins-label">GL – Aggregate</span><input placeholder="e.g. $2M" /></div>
                  <div className="ins-row"><span className="ins-label">GL – Per Occurrence</span><input placeholder="e.g. $1M" /></div>
                  <div className="ins-row"><span className="ins-label">Workers Compensation</span><input placeholder="Statutory" /></div>
                  <div className="ins-row"><span className="ins-label">Employers Liability</span><input placeholder="e.g. $500K" /></div>
                  <div className="ins-row"><span className="ins-label">Umbrella – Aggregate</span><input placeholder="e.g. $5M" /></div>
                  <div className="ins-row"><span className="ins-label">Cyber – Aggregate</span><input placeholder="e.g. $1M" /></div>
                  <div className="ins-row"><span className="ins-label">Professional Liability E&O</span><input placeholder="e.g. $1M" /></div>
                  <div className="ins-row"><span className="ins-label">Auto CSL – Hired/Non-Owned</span><input placeholder="$100K" /></div>
                </div>
              </>
            )}
            {activeTabId === 'termination' && (
              <>
                <FormSection title="Termination Clause" />
                <table className="form-table w-full border-collapse">
                  <tbody>
                    <FormRow label="Termination Type" required>
                      <FormSelect
                        options={[
                          { value: '', label: 'Select…' },
                          { value: 'Convenience — Either party with notice', label: 'Convenience — Either party with notice' },
                          { value: 'Cause — Breach/default only', label: 'Cause — Breach/default only' },
                          { value: 'Automatic — End of term', label: 'Automatic — End of term' },
                          { value: 'Hybrid — Convenience + Cause', label: 'Hybrid — Convenience + Cause' },
                        ]}
                      />
                    </FormRow>
                    <FormRow label="Notice Period (days)"><FormInput type="number" placeholder="e.g. 30" /></FormRow>
                    <FormRow label="Termination Notes"><FormTextarea placeholder="Cure period, escalation, conditions…" /></FormRow>
                  </tbody>
                </table>
              </>
            )}
            {activeTabId === 'exemption' && (
              <>
                <div className="edge-warn caution">⚠️ <strong>Exception process only.</strong> Work should not begin without a signed MSA. Leadership exemption must be documented and MSA executed ASAP.</div>
                <FormSection title="Leadership Exemption" />
                <table className="form-table w-full border-collapse">
                  <tbody>
                    <FormRow label="Exemption Granted?"><FormSelect options={[{ value: 'No', label: 'No' }, { value: 'Yes', label: 'Yes — Leadership approved to proceed without MSA' }]} /></FormRow>
                    <FormRow label="Approved By"><FormInput placeholder="Name and title of approver" /></FormRow>
                    <FormRow label="Approval Date"><FormInput type="date" /></FormRow>
                    <FormRow label="Reason"><FormInput placeholder="Describe why the exception was necessary…" /></FormRow>
                    <FormRow label="MSA Target Date"><FormInput type="date" /></FormRow>
                  </tbody>
                </table>
              </>
            )}
            {activeTabId === 'doc' && (
              <>
                <FormSection title="Document Repository" />
                <table className="form-table w-full border-collapse">
                  <tbody>
                    <FormRow label="Repository Path" required><FormInput placeholder="\\\\server\\Contracts\\ClientName\\ or SharePoint URL" /></FormRow>
                    <FormRow label="Document Stored?"><FormSelect options={[{ value: 'No', label: 'No — pending' }, { value: 'Yes', label: 'Yes — stored in Contracts folder' }]} /></FormRow>
                    <FormRow label="Archive?"><FormSelect options={[{ value: 'No', label: 'No — Active' }, { value: 'Yes', label: 'Yes — Archive this record' }]} /></FormRow>
                    <FormRow label="Notes"><FormInput placeholder="Internal notes…" /></FormRow>
                  </tbody>
                </table>
                <FormSection title="Renewal Clause Text" />
                <div style={{ fontSize: 11, color: '#6b7280', marginBottom: 4 }}>
                  Copy the exact renewal language from the contract.
                </div>
                <textarea rows={3} style={{ width: '100%', fontSize: 12, border: '1px solid #d1d1d1', padding: 6, fontFamily: 'inherit', resize: 'vertical' }} placeholder="Paste renewal clause text from contract…" />
              </>
            )}
          </div>
        )}
      </FormModal>

      {/* SOW Modal — tabs match HTML */}
      <FormModal
        open={sowModalOpen}
        onClose={() => setSowModalOpen(false)}
        title="📄 New / Edit Statement of Work"
        size="lg"
        tabs={[
          { id: 'basic', label: 'Basic Info' },
          { id: 'workflow', label: 'Workflow & Dates' },
          { id: 'financial', label: 'Financial & Rates' },
          { id: 'renewal', label: 'Renewal' },
          { id: 'doc', label: 'Document' },
        ]}
        onSave={() => setSowModalOpen(false)}
        saveLabel="💾 Save SOW"
      >
        {({ activeTabId }) => (
          <div className="p-3">
            {activeTabId === 'basic' && (
              <>
                <FormSection title="SOW Classification" />
                <table className="form-table w-full border-collapse">
                  <tbody>
                    <FormRow label="Client" required><FormInput placeholder="Client name" value={sowClient} onChange={setSowClient} /></FormRow>
                    <FormRow label="Project Name" required><FormInput placeholder="Project name" value={sowProject} onChange={setSowProject} /></FormRow>
                    <FormRow label="SOW Type" required>
                      <FormSelect
                        value={sowType}
                        onChange={setSowType}
                        options={sowTypes.map((s) => ({ value: s.name, label: s.name }))}
                        placeholder="Select…"
                      />
                    </FormRow>
                    <FormRow label="Business Unit" required>
                      <FormSelect value={sowBiz} onChange={setSowBiz} options={businessUnits.map((b) => ({ value: b.code, label: b.name }))} placeholder="Select…" />
                    </FormRow>
                    <FormRow label="Line of Business">
                      <FormSelect value={sowLob} onChange={setSowLob} options={linesOfBusiness.map((l) => ({ value: l.name, label: l.name }))} placeholder="Select…" />
                    </FormRow>
                  </tbody>
                </table>
              </>
            )}
            {activeTabId === 'workflow' && (
              <>
                <FormSection title="Workflow & Dates" />
                <table className="form-table w-full border-collapse">
                  <tbody>
                    <FormRow label="Workflow Status"><FormSelect value={sowWf} onChange={setSowWf} options={workflowStatuses.map((w) => ({ value: w, label: w }))} /></FormRow>
                    <FormRow label="Pre-Sales Date"><FormInput type="date" /></FormRow>
                    <FormRow label="Effective Date"><FormInput type="date" /></FormRow>
                    <FormRow label="Expiration Date"><FormInput type="date" /></FormRow>
                    <FormRow label="Signed Copy?"><FormSelect options={[{ value: 'No', label: 'No' }, { value: 'Yes', label: 'Yes' }]} /></FormRow>
                  </tbody>
                </table>
              </>
            )}
            {activeTabId === 'financial' && (
              <>
                <FormSection title="Financial & Rates" />
                <table className="form-table w-full border-collapse">
                  <tbody>
                    <FormRow label="Rate ($/hr)"><FormInput type="number" placeholder="e.g. 150" /></FormRow>
                    <FormRow label="Monthly ($)"><FormInput type="number" placeholder="e.g. 5000" /></FormRow>
                    <FormRow label="Total Budget ($)"><FormInput type="number" placeholder="e.g. 35000" /></FormRow>
                    <FormRow label="Billing Cycle"><FormSelect options={[{ value: 'Monthly', label: 'Monthly' }, { value: 'Weekly', label: 'Weekly' }, { value: 'Fixed', label: 'Fixed' }]} /></FormRow>
                  </tbody>
                </table>
              </>
            )}
            {activeTabId === 'renewal' && (
              <>
                <FormSection title="Renewal" />
                <table className="form-table w-full border-collapse">
                  <tbody>
                    <FormRow label="Renewal Required?"><FormSelect options={[{ value: 'No', label: 'No' }, { value: 'Yes', label: 'Yes' }]} /></FormRow>
                    <FormRow label="Subscription Tracker?"><FormSelect options={[{ value: 'No', label: 'No' }, { value: 'Yes', label: 'Yes' }]} /></FormRow>
                    <FormRow label="Notes"><FormTextarea placeholder="Renewal notes…" /></FormRow>
                  </tbody>
                </table>
              </>
            )}
            {activeTabId === 'doc' && (
              <>
                <FormSection title="Document" />
                <table className="form-table w-full border-collapse">
                  <tbody>
                    <FormRow label="Repository Path"><FormInput placeholder="\\\\server\\SOW\\Client\\" /></FormRow>
                    <FormRow label="Stored?"><FormSelect options={[{ value: 'No', label: 'No' }, { value: 'Yes', label: 'Yes' }]} /></FormRow>
                  </tbody>
                </table>
              </>
            )}
          </div>
        )}
      </FormModal>

      {/* Change Order Modal — placeholder */}
      <FormModal
        open={coModalOpen}
        onClose={() => setCoModalOpen(false)}
        title="🔀 New / Edit Change Order"
        size="lg"
        tabs={[
          { id: 'basic', label: 'Basic Info' },
          { id: 'approval', label: 'Approval' },
          { id: 'impact', label: 'Scope & Impact' },
          { id: 'doc', label: 'Document' },
        ]}
        onSave={() => setCoModalOpen(false)}
        saveLabel="💾 Save CO"
      >
        {({ activeTabId }) => (
          <div className="p-3">
            {activeTabId === 'basic' && (
              <>
                <FormSection title="CO Identification" />
                <table className="form-table w-full border-collapse">
                  <tbody>
                    <FormRow label="Parent SOW" required><FormSelect options={mockSows.map((s) => ({ value: s.id, label: `${s.client} — ${s.project}` }))} placeholder="Select SOW…" /></FormRow>
                    <FormRow label="CO Name" required><FormInput placeholder="CO-001 — Scope Extension" value={editingCo?.coName ?? ''} onChange={() => {}} /></FormRow>
                    <FormRow label="Client"><FormInput readOnly value={editingCo?.client ?? ''} onChange={() => {}} /></FormRow>
                  </tbody>
                </table>
              </>
            )}
            {activeTabId === 'approval' && (
              <>
                <FormSection title="Approval Workflow" />
                <table className="form-table w-full border-collapse">
                  <tbody>
                    <FormRow label="Approval Status"><FormSelect options={approvalStatuses.map((s) => ({ value: s, label: s }))} /></FormRow>
                    <FormRow label="Approved By"><FormInput placeholder="Name" /></FormRow>
                    <FormRow label="Approval Date"><FormInput type="date" /></FormRow>
                    <FormRow label="Signed?"><FormSelect options={[{ value: 'No', label: 'No' }, { value: 'Yes', label: 'Yes' }]} /></FormRow>
                  </tbody>
                </table>
              </>
            )}
            {activeTabId === 'impact' && (
              <>
                <FormSection title="Scope & Impact" />
                <table className="form-table w-full border-collapse">
                  <tbody>
                    <FormRow label="Trigger"><FormInput placeholder="What triggered this CO?" /></FormRow>
                    <FormRow label="Scope Impact"><FormTextarea placeholder="Describe scope impact…" /></FormRow>
                    <FormRow label="Cost Impact ($)"><FormInput type="number" placeholder="e.g. 25000" /></FormRow>
                    <FormRow label="Hours"><FormInput type="number" placeholder="e.g. 200" /></FormRow>
                    <FormRow label="Days"><FormInput type="number" placeholder="e.g. 45" /></FormRow>
                    <FormRow label="New Expiration (if any)"><FormInput type="date" /></FormRow>
                  </tbody>
                </table>
              </>
            )}
            {activeTabId === 'doc' && (
              <>
                <FormSection title="Document" />
                <table className="form-table w-full border-collapse">
                  <tbody>
                    <FormRow label="Repository Path"><FormInput placeholder="\\\\server\\CO\\Client\\" /></FormRow>
                    <FormRow label="Stored?"><FormSelect options={[{ value: 'No', label: 'No' }, { value: 'Yes', label: 'Yes' }]} /></FormRow>
                  </tbody>
                </table>
              </>
            )}
          </div>
        )}
      </FormModal>

      {/* Agreement Check Modal — placeholder; will port full logic next */}
      <Modal
        open={checkModalOpen}
        onClose={() => setCheckModalOpen(false)}
        title="🔍 Agreement Check — Search Before New Work"
        size="md"
        footer={
          <>
            <button type="button" className="dbtn" onClick={() => setCheckModalOpen(false)}>Close</button>
            <button
              type="button"
              className="dbtn primary"
              onClick={() => {
                setCheckModalOpen(false);
                openAgreementModal();
              }}
            >
              + New Agreement
            </button>
          </>
        }
      >
        <div style={{ padding: 12 }}>
          <div className="edge-warn info">
            ℹ️ <strong>Business Rule (Step 2):</strong> Always check for an existing active agreement before starting any new work or creating a new agreement.
          </div>
          <table className="form-table" style={{ marginTop: 10 }}>
            <tbody>
              <tr>
                <td>Client / Partner</td>
                <td>
                  <input
                    type="text"
                    id="chk-client"
                    placeholder="Type client name…"
                    value={checkClient}
                    onChange={(e) => setCheckClient(e.target.value)}
                    style={{ width: '100%' }}
                  />
                </td>
              </tr>
              <tr>
                <td>Agreement Type</td>
                <td>
                  <select id="chk-type" value={checkType} onChange={(e) => setCheckType(e.target.value)}>
                    <option value="">Any</option>
                    <option>MSA</option>
                    <option>NDA</option>
                    <option>Partnership</option>
                  </select>
                </td>
              </tr>
            </tbody>
          </table>

          {(() => {
            const val = checkClient.trim();
            if (val.length < 2) return null;
            const m = mockContracts.filter((c) => !c.archived && c.client.toLowerCase().includes(val.toLowerCase()) && (!checkType || c.type === checkType));
            if (!m.length) {
              return (
                <>
                  <div id="chk-result" className="chk-box miss">
                    <span className="chk-icon">❌</span>
                    <div>
                      <strong>No agreements found for "{val}"</strong>
                      <br />→ Case 1: New MSA + NDA required before engagement.
                    </div>
                  </div>
                  <div id="chk-table" />
                </>
              );
            }
            const active = m.filter((c) => ragOf(c.exp, c.dur) === 'G');
            const amber = m.filter((c) => ragOf(c.exp, c.dur) === 'A');
            const red = m.filter((c) => ragOf(c.exp, c.dur) === 'R');

            const top =
              active.length ? (
                <div id="chk-result" className="chk-box found">
                  <span className="chk-icon">✅</span>
                  <div>
                    <strong>Case 2: Active agreement found — eligible to proceed</strong>
                    <br />
                    {active[0].type} · {active[0].biz} · Effective {active[0].eff || 'ON-GOING'}
                  </div>
                </div>
              ) : amber.length ? (
                <div id="chk-result" className="chk-box warn">
                  <span className="chk-icon">⚠️</span>
                  <div>
                    <strong>Case 3: Agreement expiring — review before proceeding</strong>
                    <br />
                    Expiration: {amber[0].exp} · {daysTo(amber[0].exp)} days remaining
                  </div>
                </div>
              ) : (
                <div id="chk-result" className="chk-box miss">
                  <span className="chk-icon">❌</span>
                  <div>
                    <strong>Case 4: All agreements expired — new agreement required</strong>
                    <br />
                    Do NOT start work until new MSA is executed.
                  </div>
                </div>
              );

            return (
              <>
                {top}
                <div id="chk-table">
                  <table className="spreadsheet" style={{ marginTop: 8, fontSize: 11 }}>
                    <thead>
                      <tr>
                        <th>Client</th>
                        <th>Type</th>
                        <th>BU</th>
                        <th>Effective</th>
                        <th>Expiration</th>
                        <th>RAG</th>
                        <th>Decision</th>
                      </tr>
                    </thead>
                    <tbody>
                      {m.map((c) => {
                        const p = ragPill(c.exp, c.dur);
                        const cls = p.rag === 'G' ? 'rag-G' : p.rag === 'A' ? 'rag-A' : 'rag-R';
                        const decision = p.rag === 'G' ? '✅ Proceed' : p.rag === 'A' ? '⚠️ Review' : '❌ New Required';
                        return (
                          <tr key={c.id}>
                            <td>{c.client}</td>
                            <td>{c.type}</td>
                            <td>{c.biz}</td>
                            <td>{c.eff || '—'}</td>
                            <td>{c.exp || 'ON-GOING'}</td>
                            <td><span className={`rag-pill ${cls}`}>{p.label}</span></td>
                            <td>{decision}</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </>
            );
          })()}
        </div>
      </Modal>

      {/* Other Insert modals — placeholders to be filled from HTML */}
      <FormModal open={rateModalOpen} onClose={() => setRateModalOpen(false)} title="💲 Add / Edit Rate Record" size="sm" onSave={() => setRateModalOpen(false)} saveLabel="💾 Save Rate">
        <div className="p-3">
          <FormSection title="Rate Identification" />
          <table className="form-table w-full border-collapse">
            <tbody>
              <FormRow label="Client" required><FormInput placeholder="Client name" /></FormRow>
              <FormRow label="SOW Ref"><FormInput placeholder="e.g. India Offshore DBA" /></FormRow>
              <FormRow label="Role" required><FormInput placeholder="e.g. Senior DBA" /></FormRow>
              <FormRow label="Rate Type" required>
                <FormSelect options={[{ value: 'Hourly', label: 'Hourly' }, { value: 'Daily', label: 'Daily' }, { value: 'Monthly', label: 'Monthly' }, { value: 'Fixed', label: 'Fixed' }, { value: 'Blended', label: 'Blended' }]} />
              </FormRow>
              <FormRow label="Amount" required><FormInput type="number" placeholder="e.g. 150" /></FormRow>
              <FormRow label="From"><FormInput type="date" /></FormRow>
              <FormRow label="To"><FormInput type="date" /></FormRow>
            </tbody>
          </table>
        </div>
      </FormModal>
      <FormModal open={renewalModalOpen} onClose={() => { setRenewalModalOpen(false); setRenewalClient(''); }} title="🔄 Renewal Workflow — Client" size="md" onSave={() => setRenewalModalOpen(false)} saveLabel="Save Renewal Task">
        <div className="p-3">
          <FormSection title="Renewal Task" />
          <table className="form-table w-full border-collapse">
            <tbody>
              <FormRow label="Client" required><FormInput placeholder="Client name" value={renewalClient} onChange={setRenewalClient} /></FormRow>
              <FormRow label="Contract / SOW"><FormInput placeholder="MSA / SOW reference" /></FormRow>
              <FormRow label="Priority"><FormSelect options={[{ value: 'High', label: 'High' }, { value: 'Medium', label: 'Medium' }]} /></FormRow>
              <FormRow label="Due Date"><FormInput type="date" /></FormRow>
              <FormRow label="Assigned To"><FormInput placeholder="Owner" /></FormRow>
              <FormRow label="Required Action"><FormTextarea placeholder="Describe required action…" /></FormRow>
            </tbody>
          </table>
        </div>
      </FormModal>
      <FormModal open={subscriptionModalOpen} onClose={() => setSubscriptionModalOpen(false)} title="🔄 New / Edit Subscription" size="md" onSave={() => setSubscriptionModalOpen(false)} saveLabel="💾 Save">
        <div className="p-3">
          <FormSection title="Subscription" />
          <table className="form-table w-full border-collapse">
            <tbody>
              <FormRow label="Client" required><FormInput placeholder="Client name" /></FormRow>
              <FormRow label="Subscription Type" required><FormInput placeholder="e.g. APEX Office Print" /></FormRow>
              <FormRow label="Details"><FormInput placeholder="Plan details" /></FormRow>
              <FormRow label="BU"><FormSelect options={businessUnits.map((b) => ({ value: b.code, label: b.name }))} /></FormRow>
              <FormRow label="Invoice #"><FormInput placeholder="—" /></FormRow>
              <FormRow label="Amount"><FormInput type="number" placeholder="e.g. 5000" /></FormRow>
              <FormRow label="Start Date"><FormInput type="date" /></FormRow>
              <FormRow label="End Date"><FormInput type="date" /></FormRow>
              <FormRow label="Vendor Contact"><FormInput placeholder="Vendor + email" /></FormRow>
              <FormRow label="Notes"><FormTextarea placeholder="Notes…" /></FormRow>
            </tbody>
          </table>
        </div>
      </FormModal>
      <Modal open={renewalClauseModalOpen} onClose={() => setRenewalClauseModalOpen(false)} title={`${renewalClauseContent.client} — Renewal Clause`} size="md">
        <div className="dialog-body p-4">
          <p className="whitespace-pre-wrap text-sm text-gray-700">{renewalClauseContent.clause || '—'}</p>
        </div>
      </Modal>
      <FormModal open={partnerModalOpen} onClose={() => setPartnerModalOpen(false)} title="🤝 New / Edit Partnership" size="sm" onSave={() => setPartnerModalOpen(false)} saveLabel="💾 Save">
        <div className="p-3">
          <FormSection title="Partnership" />
          <table className="form-table w-full border-collapse">
            <tbody>
              <FormRow label="Company" required><FormInput placeholder="Company name" /></FormRow>
              <FormRow label="Type" required><FormInput placeholder="e.g. VAR" /></FormRow>
              <FormRow label="BU"><FormSelect options={businessUnits.map((b) => ({ value: b.code, label: b.name }))} /></FormRow>
              <FormRow label="Contact"><FormInput placeholder="Contact name" /></FormRow>
              <FormRow label="Email"><FormInput placeholder="email@company.com" /></FormRow>
              <FormRow label="Effective"><FormInput type="date" /></FormRow>
              <FormRow label="Expiration"><FormInput type="date" /></FormRow>
              <FormRow label="Rev Share (%)"><FormInput type="number" placeholder="e.g. 10" /></FormRow>
              <FormRow label="Notes"><FormTextarea placeholder="Notes…" /></FormRow>
            </tbody>
          </table>
        </div>
      </FormModal>
    </AppLayout>
  );
}
