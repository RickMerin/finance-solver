# Finance Solver — Mobile

Action-first personal finance app built with **React Native (Expo) + TypeScript + Supabase**.

## Core principle

Fast expense logging (target: under 10 seconds) → monthly clarity → simple insights.

## Stack

| Layer | Choice |
|-------|--------|
| Mobile | Expo SDK 56, React Native |
| Backend | Supabase (Auth + Postgres + RLS) |
| Server state | TanStack Query (optimistic updates) |
| Settings | Zustand + AsyncStorage |
| Offline cache | Last 30 days in AsyncStorage |

## Project structure

```
src/
  app/
    navigation/     Bottom tab navigator
    screens/        Home, Add, Insights, History, Settings, Auth
  components/       SummaryCard, InsightCard, TransactionCard, etc.
  services/         Supabase client + transaction/auth APIs
  store/            Currency & categories (Zustand)
  hooks/            useTransactions, useAuth, useInsights
  utils/            financeRules (insights engine), cache
  types/
supabase/schema.sql RLS-enabled schema
```

## Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Supabase

1. Create a project at [supabase.com](https://supabase.com)
2. Run `supabase/schema.sql` in the SQL Editor
3. Copy `.env.example` → `.env` and set:

```
EXPO_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
EXPO_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

### 3. Run the app

```bash
npm start
```

Then press `a` (Android), `i` (iOS simulator), or scan the QR code with Expo Go.

## MVP build phases

| Phase | Status |
|-------|--------|
| 1 — Supabase, Auth, Add transaction | ✅ Scaffolded |
| 2 — History, Home summary | ✅ Scaffolded |
| 3 — Insights engine (rules) | ✅ Scaffolded |
| 4 — Local cache + offline reads | ✅ Basic cache |
| 5 — UI polish | 🔜 Ongoing |

## Screens

- **Home** — Monthly income/expenses/balance + 1–3 rule-based insights
- **Add** — Big amount input, type toggle, category chips, optional note
- **Insights** — Breakdown, top 3 categories, health score, month comparison
- **History** — Filterable list with delete
- **Settings** — Currency, categories, sign out

## Insight rules (MVP)

- Expenses > income → overspending
- Food > 40% of expenses → high food spend
- Balance ≤ 0 with income → no savings
- Top category highlight

## What we intentionally skipped (for now)

- Heavy chart libraries
- AI features
- Category database table (plain text for speed)
- CSV export (placeholder in Settings)

## Security

- Row Level Security on `transactions`
- User-scoped queries only
- Amount validation (`amount > 0`) in DB + client
