# Contract Manager — React Frontend

React + Vite + TailwindCSS frontend converted from the HTML prototype. Excel-like data management for Contracts, Statements of Work (SOW), and Change Orders.

## Folder structure

```
src/
  components/
    Table/          DataTable, Toolbar, Pagination, cellRenderers
    Modal/          Modal, FormModal
    Form/            FormSection, FormRow, FormInput, FormSelect, FormTextarea
    Layout/          TitleBar, Ribbon, FormulaBar, SummaryRow, SheetTabs, StatusBar, AlertBar, AppLayout
  pages/
    Contracts       Agreements table + filters + Create/Edit modal
    StatementsOfWork  SOW table + filters + modal
    ChangeOrders     Change Orders table + filters + modal
  hooks/
    useTableData    Filter/sort/selection state for tables
    usePagination   Simple pagination
  services/
    contractService   Mock — replace with API later
    sowService        Mock — replace with API later
    changeOrderService Mock — replace with API later
  utils/
    ragHelper       RAG (Red/Amber/Green) and days-left helpers
    formatters      fmtMoney, fmtDate, checkDisplay
    validation      Validation structure (rules + validate()) for forms
  mock/
    contracts, sows, changeOrders, lookups (businessUnits, contractTypes, sowTypes, etc.)
  App.jsx
  main.jsx
  index.css
```

## Run

- `npm install`
- `npm run dev` — dev server
- `npm run build` — production build

## UI behavior

- **Excel-like table**: Sticky header and row numbers, sortable columns, row selection, RAG pills and badges.
- **Create/Edit modal**: FormModal with optional tabs; controlled inputs; validation structure in place (no full validation yet).
- **Search and filter**: Toolbar with search input and dropdowns per sheet (BU, Type, RAG, Status, etc.).
- **Status dropdown**: Filters use status/RAG/approval options from mock lookups.
- **Pagination**: Simple previous/next with “X–Y of Z” on each sheet.
- **Tab navigation**: Sheet tabs (Agreements, SOW, Change Orders) switch the main content.

## Data and API readiness

- **Mock data**: `src/mock/` holds contracts, SOWs, change orders and lookups. Relationships: Contract → multiple SOW; SOW → multiple Change Orders.
- **Services**: `src/services/` expose `getContracts()`, `getSows()`, `getChangeOrders()`, `saveContract()`, etc. Currently return mock data; replace with `fetch`/API calls when backend is ready.
- **State**: Tables use React state (and hooks). Replace with API calls in services and update state from responses to integrate real APIs.

## Validation

- `src/utils/validation.js` defines `validationRules` and `validate()`. FormModal accepts a `validate` callback; wire it to run these rules before save when you implement full validation.
