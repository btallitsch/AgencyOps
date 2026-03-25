# AgencyOps — Client Delivery Intelligence

A React + TypeScript SaaS MVP for marketing agencies to track client deliverables with an AI-style intelligence layer.

## Stack
- **Vite** + **React 18** + **TypeScript**
- **Recharts** for workload visualization
- **Lucide React** for icons
- **date-fns** for date calculations
- CSS Modules for component-scoped styles
- **No backend** — localStorage-ready, Firebase-ready

## Architecture

```
src/
├── types/          # Single source of truth for all TypeScript types
├── data/           # Mock data (swap for API calls)
├── utils/
│   ├── intelligence.ts   # Core intelligence engine (alerts, metrics, filters)
│   └── dateUtils.ts      # Date helpers
├── hooks/
│   └── useAgencyOps.ts   # All app state in one clean hook
└── components/
    ├── Layout/            # Sidebar navigation
    ├── Dashboard/         # KPI cards + command center
    ├── IntelligenceAlerts/# Risk alert panel
    ├── ClientSummaryBar/  # Per-client health cards
    ├── DeliverableTable/  # Sortable/filterable table
    ├── WorkloadChart/     # Team workload bar chart
    ├── AddDeliverableModal/
    └── StatusBadge/
```

## Intelligence Alerts
- **Client at Risk** — 2+ overdue or 1 overdue + 1 blocked
- **Deadline Risk** — items due within 72 hours
- **Workload Imbalance** — one owner 80%+ above team average
- **Scope Creep** — deliverable count exceeds contracted scope

## Getting Started

```bash
npm install
npm run dev
```

## Deployment (Vercel)

```bash
npm run build
# Push to GitHub → connect to Vercel → deploy
```
