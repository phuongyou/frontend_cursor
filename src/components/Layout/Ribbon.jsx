import React, { useState } from 'react';

export function Ribbon({
  onOpenAgreement,
  onOpenSow,
  onOpenCo,
  onOpenAgreementCheck,
  onOpenSubscription,
  onOpenRate,
  onOpenRenewal,
  onOpenPartner,
  onShowSheet,
  onExportCsv,
  onToggleArchived,
  showArchived,
}) {
  const [activeTab, setActiveTab] = useState('home');

  return (
    <div className="ribbon">
      <div className="ribbon-tabs">
        <div className={`ribbon-tab ${activeTab === 'home' ? 'active' : ''}`} onClick={() => setActiveTab('home')}>Home</div>
        <div className={`ribbon-tab ${activeTab === 'insert' ? 'active' : ''}`} onClick={() => setActiveTab('insert')}>Insert</div>
        <div className={`ribbon-tab ${activeTab === 'workflow' ? 'active' : ''}`} onClick={() => setActiveTab('workflow')}>Workflow</div>
        <div className={`ribbon-tab ${activeTab === 'view' ? 'active' : ''}`} onClick={() => setActiveTab('view')}>View</div>
        <div className={`ribbon-tab ${activeTab === 'reports' ? 'active' : ''}`} onClick={() => setActiveTab('reports')}>Reports</div>
      </div>
      <div className="ribbon-content">
        {/* HOME */}
        <div className={`ribbon-panel ${activeTab === 'home' ? 'active' : ''}`} id="rp-home">
          <div className="ribbon-group">
            <div className="ribbon-buttons">
              <div className="rb primary" onClick={onOpenAgreement}><div className="rb-icon">📋</div>New Agreement</div>
              <div className="rb" onClick={onOpenSow}><div className="rb-icon">📄</div>New SOW</div>
              <div className="rb" onClick={onOpenCo}><div className="rb-icon">🔀</div>New CO</div>
            </div>
            <div className="ribbon-group-label">New</div>
          </div>
          <div className="ribbon-group">
            <div className="ribbon-buttons">
              <div className="rb small" onClick={onOpenAgreementCheck}><span className="rb-icon">🔍</span> Agreement Check</div>
              <div className="rb small" onClick={() => onShowSheet?.('eligibility')}><span className="rb-icon">✅</span> Work Eligibility</div>
              <div className="rb small" onClick={() => onShowSheet?.('renewals')}><span className="rb-icon">🔔</span> Renewal Tasks</div>
              <div className="rb small" onClick={() => onShowSheet?.('pipeline')}><span className="rb-icon">📦</span> Pre-Sales Pipeline</div>
            </div>
            <div className="ribbon-group-label">Workflow</div>
          </div>
          <div className="rb sep" />
          <div className="ribbon-group">
            <div className="ribbon-buttons">
              <div className="rb small" onClick={onExportCsv}><span className="rb-icon">💾</span> Export CSV</div>
              <div className="rb small" onClick={() => onShowSheet?.('reports')}><span className="rb-icon">📊</span> Reports</div>
              <div className="rb small" onClick={() => onShowSheet?.('flow')}><span className="rb-icon">🗺️</span> Decision Flow</div>
            </div>
            <div className="ribbon-group-label">Reports</div>
          </div>
          <div className="ribbon-group">
            <div className="ribbon-buttons">
              <div
                className="rb small"
                onClick={onToggleArchived}
                title="Hiện/ẩn các agreements đã archive (hết hạn / không còn dùng). Records archive không bị xóa — vẫn lưu cho audit trail."
              >
                <span className="rb-icon">🗄️</span> <span id="archive-btn-lbl">{showArchived ? 'Hide Archived' : 'Show Archived'}</span>
              </div>
            </div>
            <div className="ribbon-group-label">Archive</div>
          </div>
        </div>

        {/* INSERT */}
        <div className={`ribbon-panel ${activeTab === 'insert' ? 'active' : ''}`} id="rp-insert">
          <div className="ribbon-group">
            <div className="ribbon-buttons">
              <div className="rb" onClick={onOpenAgreement}><div className="rb-icon">📋</div>Agreement</div>
              <div className="rb" onClick={onOpenSow}><div className="rb-icon">📄</div>SOW</div>
              <div className="rb" onClick={onOpenCo}><div className="rb-icon">🔀</div>Change Order</div>
              <div className="rb" onClick={onOpenSubscription}><div className="rb-icon">🔄</div>Subscription</div>
              <div className="rb" onClick={onOpenRate}><div className="rb-icon">💲</div>Rate History</div>
              <div className="rb" onClick={onOpenRenewal}><div className="rb-icon">🔔</div>Renewal Task</div>
              <div className="rb" onClick={onOpenPartner}><div className="rb-icon">🤝</div>Partnership</div>
            </div>
            <div className="ribbon-group-label">Insert Record</div>
          </div>
        </div>

        {/* WORKFLOW */}
        <div className={`ribbon-panel ${activeTab === 'workflow' ? 'active' : ''}`} id="rp-workflow">
          <div className="ribbon-group">
            <div className="ribbon-buttons">
              <div className="rb" onClick={onOpenAgreementCheck}><div className="rb-icon">🔍</div>Agmt Check</div>
              <div className="rb" onClick={() => onShowSheet?.('eligibility')}><div className="rb-icon">✅</div>Eligibility</div>
              <div className="rb" onClick={() => onShowSheet?.('pipeline')}><div className="rb-icon">📦</div>Pipeline</div>
              <div className="rb" onClick={() => onShowSheet?.('renewals')}><div className="rb-icon">🔔</div>Renewals</div>
              <div className="rb" onClick={() => onShowSheet?.('flow')}><div className="rb-icon">🗺️</div>Flow Map</div>
            </div>
            <div className="ribbon-group-label">Lifecycle Steps</div>
          </div>
        </div>

        {/* VIEW */}
        <div className={`ribbon-panel ${activeTab === 'view' ? 'active' : ''}`} id="rp-view">
          <div className="ribbon-group">
            <div className="ribbon-buttons">
              <div className="rb small" onClick={() => onShowSheet?.('agreements')}><span className="rb-icon">📋</span> Agreements</div>
              <div className="rb small" onClick={() => onShowSheet?.('sow')}><span className="rb-icon">📄</span> SOW</div>
              <div className="rb small" onClick={() => onShowSheet?.('change-orders')}><span className="rb-icon">🔀</span> Change Orders</div>
              <div className="rb small" onClick={() => onShowSheet?.('rate-history')}><span className="rb-icon">💲</span> Rate History</div>
              <div className="rb small" onClick={() => onShowSheet?.('insurance')}><span className="rb-icon">🛡️</span> Insurance</div>
              <div className="rb small" onClick={() => onShowSheet?.('subscriptions')}><span className="rb-icon">🔄</span> Subscriptions</div>
              <div className="rb small" onClick={() => onShowSheet?.('partnerships')}><span className="rb-icon">🤝</span> Partnerships</div>
              <div className="rb small" onClick={() => onShowSheet?.('contacts')}><span className="rb-icon">👥</span> Contacts</div>
              <div className="rb small" onClick={() => onShowSheet?.('audit')}><span className="rb-icon">📝</span> Audit Log</div>
            </div>
            <div className="ribbon-group-label">All Sheets</div>
          </div>
        </div>

        {/* REPORTS */}
        <div className={`ribbon-panel ${activeTab === 'reports' ? 'active' : ''}`} id="rp-reports">
          <div className="ribbon-group">
            <div className="ribbon-buttons">
              <div className="rb" onClick={() => onShowSheet?.('reports')}><div className="rb-icon">📊</div>Dashboard</div>
              <div className="rb" onClick={() => onShowSheet?.('flow')}><div className="rb-icon">🗺️</div>Decision Flow</div>
              <div className="rb" onClick={() => onShowSheet?.('pipeline')}><div className="rb-icon">📦</div>Pipeline</div>
            </div>
            <div className="ribbon-group-label">Views</div>
          </div>
          <div className="ribbon-group">
            <div className="ribbon-buttons">
              <div className="rb small" onClick={onExportCsv}><span className="rb-icon">📥</span> Export CSV</div>
            </div>
            <div className="ribbon-group-label">Export</div>
          </div>
        </div>
      </div>
    </div>
  );
}
