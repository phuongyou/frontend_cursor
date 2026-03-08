import React, { useMemo } from 'react';
import { mockSows } from '../mock';
import { WfBadge } from '../components/Table/cellRenderers';
import { fmtMoney } from '../utils/formatters';

export function PipelinePage({ onOpenSowModal }) {
  const stages = useMemo(() => ['Draft', 'Pre-Sales Draft', 'Pending Client', 'Executed'], []);
  const stageCount = (s) => mockSows.filter((x) => x.wf === s).length;
  const stageSows = (s) => mockSows.filter((x) => x.wf === s);

  return (
    <div className="grid-container" id="grid-pipeline" style={{ display: '', overflow: 'auto', padding: 16, background: '#f0f0f0' }}>
      <div id="pipeline-content">
        <div style={{ fontWeight: 700, fontSize: 13, color: '#217346', marginBottom: 12 }}>
          📦 Pre-Sales Pipeline — SOW Workflow Tracker
        </div>

        <div style={{ display: 'flex', gap: 0, marginBottom: 16 }}>
          {stages.map((s, i) => (
            <React.Fragment key={s}>
              <div
                style={{
                  flex: 1,
                  border: '1px solid #d1d1d1',
                  background: 'white',
                  padding: 10,
                  textAlign: 'center',
                  borderRight: i < stages.length - 1 ? 'none' : '1px solid #d1d1d1',
                }}
              >
                <div
                  style={{
                    fontSize: 24,
                    fontWeight: 700,
                    fontFamily: 'Calibri',
                    color:
                      s === 'Executed'
                        ? '#1e6b45'
                        : s === 'Pre-Sales Draft'
                          ? '#854d0e'
                          : s === 'Pending Client'
                            ? '#1e40af'
                            : '#374151',
                  }}
                >
                  {stageCount(s)}
                </div>
                <div style={{ fontSize: 11, color: '#666' }}>
                  <WfBadge status={s} />
                </div>
              </div>
              {i < stages.length - 1 && (
                <div style={{ display: 'flex', alignItems: 'center', fontSize: 20, color: '#ccc' }}>▶</div>
              )}
            </React.Fragment>
          ))}
        </div>

        <div style={{ background: 'white', border: '1px solid #d1d1d1', padding: 12, marginBottom: 12 }}>
          <div style={{ fontWeight: 700, fontSize: 12, color: '#854d0e', marginBottom: 8 }}>
            📤 Pre-Sales Drafts — Pending Client Response
          </div>
          <table className="spreadsheet" style={{ fontSize: 12 }}>
            <thead>
              <tr>
                <th className="row-num-header" />
                <th>Client</th>
                <th>Project</th>
                <th>SOW Type</th>
                <th>Sent Date</th>
                <th>Days Waiting</th>
                <th>Rate</th>
                <th>Est. Value</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {stageSows('Pre-Sales Draft').map((s, i) => {
                const waiting = s.preSales ? Math.floor((Date.now() - new Date(s.preSales).getTime()) / 86400000) : null;
                const waitingCls = waiting != null ? (waiting > 30 ? 'cell-red' : waiting > 14 ? 'cell-amber' : 'cell-green') : '';
                return (
                  <tr key={s.id}>
                    <td className="row-num">{i + 1}</td>
                    <td className="cell-bold">{s.client}</td>
                    <td>{s.project}</td>
                    <td>{s.sowType}</td>
                    <td className="cell-mono">{s.preSales || '—'}</td>
                    <td>{waiting != null ? <span className={waitingCls}>{waiting}d</span> : '—'}</td>
                    <td>${s.rate}/hr</td>
                    <td>{s.monthly ? `$${s.monthly}/mo` : s.total ? fmtMoney(s.total) : 'TBD'}</td>
                    <td><WfBadge status={s.wf} /></td>
                    <td>
                      <span className="cell-link" onClick={onOpenSowModal}>✏️</span>{' '}
                      <span className="cell-link" style={{ color: '#217346' }}>📤 Follow Up</span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div style={{ background: '#fde8e8', border: '1px solid #fca5a5', padding: '10px 12px' }}>
          <div style={{ fontWeight: 700, fontSize: 12, color: '#9b1c1c', marginBottom: 6 }}>🔴 Edge Cases — Risk Items</div>
          <div className="edge-warn risk">🔴 <strong>Case E2:</strong> LA Metro SOW — Work started without signed SOW. Email authorization on file. Obtain signed SOW immediately.</div>
          <div className="edge-warn caution">⚠️ <strong>Case E1:</strong> American Leather — Work ongoing under leadership exemption. MSA must be executed. Days since expiry: 312.</div>
        </div>
      </div>
    </div>
  );
}

export default function Pipeline() {
  return <PipelinePage />;
}

