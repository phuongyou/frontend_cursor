import React from 'react';
import { TitleBar } from './TitleBar';
import { Ribbon } from './Ribbon';
import { FormulaBar } from './FormulaBar';
import { AlertBar } from './AlertBar';
import { SummaryRow } from './SummaryRow';
import { SheetTabs } from './SheetTabs';
import { StatusBar } from './StatusBar';

export function AppLayout({
  children,
  formulaBarRef,
  formulaValue,
  summaryCounts,
  activeSheetId,
  onSelectSheet,
  onSummaryCellClick,
  recordCount,
  sheetName,
  statusBarCounts,
  zoomPercent,
  onZoomChange,
  onToggleDarkMode,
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
  return (
    <div style={{ display: 'flex', flexDirection: 'column', flex: 1, overflow: 'hidden' }}>
      <TitleBar onToggleDarkMode={onToggleDarkMode} />
      <Ribbon
        onOpenAgreement={onOpenAgreement}
        onOpenSow={onOpenSow}
        onOpenCo={onOpenCo}
        onOpenAgreementCheck={onOpenAgreementCheck}
        onOpenSubscription={onOpenSubscription}
        onOpenRate={onOpenRate}
        onOpenRenewal={onOpenRenewal}
        onOpenPartner={onOpenPartner}
        onShowSheet={onShowSheet}
        onExportCsv={onExportCsv}
        onToggleArchived={onToggleArchived}
        showArchived={showArchived}
      />
      <FormulaBar cellRef={formulaBarRef} formulaValue={formulaValue} />
      <AlertBar variant="red" strongText="2 OVERDUE:" message="American Leather MSA expired 312 days ago · iTradeNetwork SOW expired — immediate action required" onClick={() => onShowSheet?.('renewals')} />
      <AlertBar variant="amber" strongText="5 items need attention:" message="3 Agreements in Amber · 2 Pre-Sales Drafts pending · 1 SOW missing signed copy · Click to review" onClick={() => onShowSheet?.('renewals')} />
      <SummaryRow counts={summaryCounts} onCellClick={onSummaryCellClick} />
      <div className="main-area">
        {children}
      </div>
      <SheetTabs activeSheetId={activeSheetId} onSelectSheet={onSelectSheet} recordCount={recordCount} sheetName={sheetName} />
      <StatusBar
        sheetName={sheetName}
        recordCount={statusBarCounts?.records}
        green={statusBarCounts?.green}
        amber={statusBarCounts?.amber}
        red={statusBarCounts?.red}
        zoomPercent={zoomPercent}
        onZoomChange={onZoomChange}
      />
    </div>
  );
}
