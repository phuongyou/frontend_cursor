import React, { useMemo } from 'react';
import {
  mockContracts,
  mockSows,
  mockChangeOrders,
  mockInsurance,
  mockRenewalTasks,
  mockEligibility,
} from '../mock';
import { daysTo, ragOf } from '../utils/ragHelper';
import { fmtMoney } from '../utils/formatters';

export function ReportsPage() {
  const metrics = useMemo(() => {
    const active = mockContracts.filter((c) => !c.archived && ragOf(c.exp, c.dur) === 'G').length;
    const amber = mockContracts.filter((c) => !c.archived && ragOf(c.exp, c.dur) === 'A').length;
    const red = mockContracts.filter((c) => !c.archived && ragOf(c.exp, c.dur) === 'R').length;
    const ongoing = mockContracts.filter((c) => !c.archived && (!c.exp || c.dur === 'ON-GOING')).length;
    const total = active + amber + red;
    const preSales = mockSows.filter((s) => s.wf === 'Pre-Sales Draft').length;
    const unsigned = mockSows.filter((s) => s.signed !== 'Yes' && s.wf === 'Executed').length;
    const coTotals = mockSows
      .map((s) => {
        const coSum = mockChangeOrders.filter((co) => co.sowId === s.id).reduce((a, co) => a + co.costImpact, 0);
        return { client: s.client, project: s.project, original: s.total || 0, coImpact: coSum, total: (s.total || 0) + coSum };
      })
      .filter((x) => x.total > 0);
    return { active, amber, red, ongoing, total, preSales, unsigned, coTotals };
  }, []);

  return (
    <div className="grid-container" id="grid-reports" style={{ display: '', overflow: 'auto', padding: 16, background: '#f0f0f0' }}>
      <div className="rpt-grid" id="reports-content">
        <div style={{ fontWeight: 700, fontSize: 13, color: '#217346', marginBottom: 12, gridColumn: '1/-1' }}>
          📊 Contract Manager — Reports Dashboard
        </div>

        <div className="rpt-card">
          <div className="rpt-title">📋 Agreement Status</div>
          <table className="rpt-table">
            <tbody>
              <tr>
                <td>🟢 Active (Green)</td>
                <td style={{ color: '#1e6b45' }}>{metrics.active}</td>
                <td className="rpt-bar-wrap">
                  <div className="rpt-bar-bg">
                    <div className="rpt-bar-fill" style={{ width: `${Math.round((metrics.active / metrics.total) * 100) || 0}%`, background: '#1e6b45' }} />
                  </div>
                </td>
              </tr>
              <tr>
                <td>🟡 Expiring (Amber)</td>
                <td style={{ color: '#92600a' }}>{metrics.amber}</td>
                <td className="rpt-bar-wrap">
                  <div className="rpt-bar-bg">
                    <div className="rpt-bar-fill" style={{ width: `${Math.round((metrics.amber / metrics.total) * 100) || 0}%`, background: '#92600a' }} />
                  </div>
                </td>
              </tr>
              <tr>
                <td>🔴 Expired (Red)</td>
                <td style={{ color: '#c00000' }}>{metrics.red}</td>
                <td className="rpt-bar-wrap">
                  <div className="rpt-bar-bg">
                    <div className="rpt-bar-fill" style={{ width: `${Math.round((metrics.red / metrics.total) * 100) || 0}%`, background: '#c00000' }} />
                  </div>
                </td>
              </tr>
              <tr><td>ON-GOING (Evergreen)</td><td>{metrics.ongoing}</td><td /></tr>
              <tr><td>Archived</td><td>{mockContracts.filter((c) => c.archived).length}</td><td /></tr>
              <tr><td>Leadership Exemptions</td><td style={{ color: '#c2410c' }}>{mockContracts.filter((c) => c.exemption).length}</td><td /></tr>
            </tbody>
          </table>
        </div>

        <div className="rpt-card">
          <div className="rpt-title">📄 SOW Pipeline & Status</div>
          <table className="rpt-table">
            <tbody>
              <tr><td>✔ Executed</td><td style={{ color: '#1e6b45' }}>{mockSows.filter((s) => s.wf === 'Executed').length}</td><td /></tr>
              <tr>
                <td>📤 Pre-Sales Drafts</td>
                <td style={{ color: '#854d0e' }}>{metrics.preSales}</td>
                <td className="rpt-bar-wrap">
                  <div className="rpt-bar-bg">
                    <div className="rpt-bar-fill" style={{ width: `${Math.round((metrics.preSales / mockSows.length) * 100) || 0}%`, background: '#854d0e' }} />
                  </div>
                </td>
              </tr>
              <tr><td>⏳ Pending Client</td><td>{mockSows.filter((s) => s.wf === 'Pending Client').length}</td><td /></tr>
              <tr><td>⚠ Work w/o Signed SOW</td><td style={{ color: '#c00000' }}>{mockSows.filter((s) => s.authWithout).length}</td><td /></tr>
              <tr><td>🗄 Archived</td><td>{mockSows.filter((s) => s.wf === 'Archived').length}</td><td /></tr>
            </tbody>
          </table>
        </div>

        <div className="rpt-card rpt-card-full">
          <div className="rpt-title">🔀 CO Financial Rollup</div>
          <table className="rpt-table" style={{ fontSize: 11 }}>
            <thead>
              <tr>
                <th className="td-cell">Client / SOW</th>
                <th className="td-cell">Original</th>
                <th className="td-cell">CO Impact</th>
                <th className="td-cell">Grand Total</th>
              </tr>
            </thead>
            <tbody>
              {metrics.coTotals.map((r) => (
                <tr key={`${r.client}-${r.project}`}>
                  <td className="td-cell">
                    {r.client}
                    <div style={{ fontSize: 10, color: '#666' }}>{r.project}</div>
                  </td>
                  <td className="td-cell" style={{ textAlign: 'right' }}>{fmtMoney(r.original)}</td>
                  <td className="td-cell" style={{ textAlign: 'right', color: r.coImpact > 0 ? '#1e6b45' : '#c00000' }}>
                    {r.coImpact > 0 ? '+' : ''}{fmtMoney(r.coImpact)}
                  </td>
                  <td className="td-cell" style={{ textAlign: 'right', fontWeight: 700 }}>{fmtMoney(r.total)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="rpt-card">
          <div className="rpt-title">🛡️ Insurance Exposure</div>
          <table className="rpt-table">
            <tbody>
              <tr><td>Contracts requiring insurance</td><td>{mockInsurance.length}</td></tr>
              <tr><td>COI on file</td><td style={{ color: '#1e6b45' }}>{mockInsurance.filter((i) => i.coi === 'Yes').length}</td></tr>
              <tr><td>Missing COI</td><td style={{ color: '#c00000' }}>{mockInsurance.filter((i) => i.coi !== 'Yes').length}</td></tr>
              <tr><td>Waiver of Subrogation</td><td>{mockInsurance.filter((i) => i.waiver === 'Yes').length}</td></tr>
              <tr><td>Tail Coverage Required</td><td style={{ color: '#92600a' }}>{mockInsurance.filter((i) => i.tail === 'Yes').length}</td></tr>
            </tbody>
          </table>
        </div>

        <div className="rpt-card">
          <div className="rpt-title">📅 Expiration Monitoring</div>
          <table className="rpt-table">
            <tbody>
              <tr><td>Expiring ≤ 30 days</td><td style={{ color: '#c00000' }}>{mockContracts.filter((c) => !c.archived && c.exp && daysTo(c.exp) >= 0 && daysTo(c.exp) <= 30).length}</td></tr>
              <tr><td>Expiring ≤ 60 days</td><td style={{ color: '#c00000' }}>{mockContracts.filter((c) => !c.archived && c.exp && daysTo(c.exp) >= 0 && daysTo(c.exp) <= 60).length}</td></tr>
              <tr><td>Expiring ≤ 90 days</td><td style={{ color: '#92600a' }}>{mockContracts.filter((c) => !c.archived && c.exp && daysTo(c.exp) >= 0 && daysTo(c.exp) <= 90).length}</td></tr>
              <tr><td>Expiring ≤ 180 days</td><td style={{ color: '#92600a' }}>{mockContracts.filter((c) => !c.archived && c.exp && daysTo(c.exp) >= 0 && daysTo(c.exp) <= 180).length}</td></tr>
              <tr><td>ON-GOING (no expiry)</td><td>{metrics.ongoing}</td></tr>
              <tr><td>Overdue renewal tasks</td><td style={{ color: '#c00000' }}>{mockRenewalTasks.filter((r) => r.status === 'Overdue').length}</td></tr>
            </tbody>
          </table>
        </div>

        <div className="rpt-card">
          <div className="rpt-title">✅ Work Eligibility</div>
          <table className="rpt-table">
            <tbody>
              <tr><td>✅ Eligible for new work</td><td style={{ color: '#1e6b45' }}>{mockEligibility.filter((e) => e.elig === 'Eligible').length}</td></tr>
              <tr><td>⚠️ Review before engaging</td><td style={{ color: '#92600a' }}>{mockEligibility.filter((e) => e.elig === 'Review').length}</td></tr>
              <tr><td>❌ Blocked — need new MSA</td><td style={{ color: '#c00000' }}>{mockEligibility.filter((e) => e.elig === 'Blocked').length}</td></tr>
              <tr><td>⚠ Exemption active</td><td style={{ color: '#c2410c' }}>{mockEligibility.filter((e) => e.elig === 'Exemption').length}</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default function Reports() {
  return <ReportsPage />;
}

