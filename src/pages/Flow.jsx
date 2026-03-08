import React from 'react';

export function FlowPage() {
  const html = `
  <div style="font-weight:700;font-size:13px;color:#7c3aed;margin-bottom:16px">🗺️ Contract Lifecycle Decision Flow — All 18 Use Cases</div>
  <div style="display:flex;gap:24px;align-items:flex-start;flex-wrap:wrap">

  <div style="min-width:280px">
    <div style="font-weight:700;font-size:11px;color:white;background:#217346;padding:4px 8px;margin-bottom:8px">PARENT AGREEMENTS (Cases 1–6)</div>
    <div class="dt-col">
      <div class="dt-box dt-blue">🔍 Agreement Check<br><small>ALWAYS first step</small></div>
      <div class="dt-line"></div>
      <div class="dt-row">
        <div class="dt-col"><div class="dt-box dt-green" style="font-size:11px">✅ Found — Active<br>Case 2: Proceed to SOW</div></div>
        <div class="dt-col"><div class="dt-box dt-amber" style="font-size:11px">⚠️ Found — Amber<br>Case 3: Review &amp; Renew</div></div>
        <div class="dt-col"><div class="dt-box dt-red" style="font-size:11px">❌ Not Found / Red<br>Case 1/4: New Agreement</div></div>
      </div>
      <div class="dt-line"></div>
      <div class="dt-row">
        <div class="dt-box dt-gray" style="font-size:10px">Case 3 Options:<br>A) Renew Existing<br>B) New MSA<br>C) Email Approval<br>D) Close/Don't Renew</div>
      </div>
      <div class="dt-line"></div>
      <div class="dt-box dt-amber" style="font-size:11px">Case 5: Leadership Exemption<br>⚠️ Exception only — exec MSA ASAP</div>
      <div class="dt-line"></div>
      <div class="dt-box dt-gray" style="font-size:11px">Case 6: NDA Only<br>No insurance req. · Eligible NDA work only<br>NOT eligible for billable services</div>
    </div>
  </div>

  <div style="min-width:280px">
    <div style="font-weight:700;font-size:11px;color:white;background:#2563eb;padding:4px 8px;margin-bottom:8px">SOW LIFECYCLE (Cases 7–11)</div>
    <div class="dt-col">
      <div class="dt-box dt-blue" style="font-size:11px">Case 7: New SOW<br>MSA Active required ✅</div>
      <div class="dt-line"></div>
      <div class="dt-row">
        <div class="dt-col">
          <div class="dt-box dt-amber" style="font-size:10px">Case 8: Pre-Sales Draft<br>📤 Sent via email<br>→ Enter in system NOW<br>→ Track until signed</div>
        </div>
        <div class="dt-col">
          <div class="dt-box dt-red" style="font-size:10px">Case 11: No Signed SOW<br>🔴 Risk — no protection<br>→ Formal auth needed<br>→ Obtain SOW ASAP</div>
        </div>
      </div>
      <div class="dt-line"></div>
      <div class="dt-box dt-green" style="font-size:11px">Executed SOW<br>✅ Client signs FIRST → Internal signs</div>
      <div class="dt-line"></div>
      <div class="dt-row">
        <div class="dt-col"><div class="dt-box dt-amber" style="font-size:10px">Case 9: Amber<br>90–180 days<br>→ Rate review<br>→ Renew / New SOW</div></div>
        <div class="dt-col"><div class="dt-box dt-red" style="font-size:10px">Case 10: Expired<br>Work still running<br>→ URGENT: Stop work<br>or get auth + new SOW</div></div>
      </div>
    </div>
  </div>

  <div style="min-width:260px">
    <div style="font-weight:700;font-size:11px;color:white;background:#7c3aed;padding:4px 8px;margin-bottom:8px">CHANGE ORDERS (Cases 12–15)</div>
    <div class="dt-col">
      <div class="dt-box dt-blue" style="font-size:11px">Trigger:<br>Scope / Price / Timeline / Rate</div>
      <div class="dt-line"></div>
      <div class="dt-box dt-gray" style="font-size:11px">Draft CO<br>Sequential: CO-001, CO-002…<br>Must reference parent SOW</div>
      <div class="dt-line"></div>
      <div class="dt-box dt-amber" style="font-size:11px">Internal Approval FIRST<br>→ Client Approval</div>
      <div class="dt-line"></div>
      <div class="dt-box dt-green" style="font-size:11px">Executed CO<br>Store in same folder as SOW</div>
      <div class="dt-line"></div>
      <div class="dt-box dt-red" style="font-size:11px">⚠️ Post-Exec Checklist:<br>✅ SOW Total Updated?<br>✅ SOW Expiry Updated?<br>✅ Sub. Tracker Updated?<br>✅ PM Spreadsheet Updated?<br>✅ Rate History Updated?</div>
    </div>
  </div>

  <div style="min-width:220px">
    <div style="font-weight:700;font-size:11px;color:white;background:#0891b2;padding:4px 8px;margin-bottom:8px">SUBSCRIPTIONS (Cases 16–17)</div>
    <div class="dt-col">
      <div class="dt-box dt-blue" style="font-size:11px">Subscription Tracker<br>90-day alert → Teams notification</div>
      <div class="dt-line"></div>
      <div class="dt-row">
        <div class="dt-col"><div class="dt-box dt-green" style="font-size:10px">Case 16A:<br>Still Supported<br>→ Renew with vendor<br>→ Review pricing<br>→ Update tracker</div></div>
        <div class="dt-col"><div class="dt-box dt-red" style="font-size:10px">Case 16B:<br>Not Supported<br>→ Notify client<br>→ Find alternative</div></div>
      </div>
      <div class="dt-line"></div>
      <div class="dt-box dt-amber" style="font-size:10px">Case 17: Payment Failed<br>VOID / Overdue<br>→ Resolve or terminate</div>
    </div>
    <div style="margin-top:16px;font-weight:700;font-size:11px;color:white;background:#c2410c;padding:4px 8px;margin-bottom:8px">EDGE CASES (E1–E8)</div>
    <div style="font-size:11px">
      <div class="edge-warn risk">E1: Work without MSA — exemption only</div>
      <div class="edge-warn risk">E2: Work without signed SOW — auth required</div>
      <div class="edge-warn caution">E3: CO without SOW reference — blocked</div>
      <div class="edge-warn caution">E4: CO changes expiry — update tracker!</div>
      <div class="edge-warn caution">E5: Client template — request exec copy</div>
      <div class="edge-warn info">E6: Rate History — always capture rates</div>
      <div class="edge-warn info">E7: Expired records — archive, never delete</div>
      <div class="edge-warn info">E8: Agreement Check — mandatory step 1</div>
    </div>
  </div>

  </div>
  `;

  return (
    <div className="grid-container" id="grid-flow" style={{ display: '', overflow: 'auto', padding: 16, background: '#f5f5f0' }}>
      <div id="flow-content">
        <div dangerouslySetInnerHTML={{ __html: html }} />
      </div>
    </div>
  );
}

export default function Flow() {
  return <FlowPage />;
}

