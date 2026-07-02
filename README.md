# OrderFlow Frontend

Vite + React + TypeScript frontend for OrderFlow, built with **Tailwind CSS v4**, **shadcn/ui**, **TanStack Query**, and **Axios**.

### Tech stack
- **UI**: Tailwind CSS v4 + shadcn/ui (Base UI primitives)
- **Data fetching**: TanStack Query (`@tanstack/react-query`) + Axios
- **Build tooling**: Vite

### Running locally

```bash
npm install
npm run dev
```

Configure API base URL in `.env`:

```bash
VITE_API_BASE_URL=http://localhost:5000/api/v1
```

### Folder structure (high level)

`src/` is organized by responsibility (scales well as features grow):

- **`api/`**: Axios instance + shared error handling
  - `src/api/apiClient.ts`: base URL, interceptors
  - `src/api/apiError.ts`: normalized API errors
  - `src/api/unwrapResponse.ts`: unwraps backend response `{ success, data }`
- **`services/`**: network calls (no React)
  - ex: `src/services/fetchOrders.ts`
  - ex: `src/services/fetchSchedulerExecutionLogs.ts`
- **`hooks/`**: TanStack Query hooks + UI hooks
  - ex: `src/hooks/useFetchOrders.ts`
  - ex: `src/hooks/useDebouncedValue.ts` (debounce)
- **`components/`**: UI/feature components
  - `src/components/orders/*`: Orders dashboard (grid/table, search, pagination, history dialog)
  - `src/components/scheduler-logs/*`: Scheduler logs dashboard
  - `src/components/ui/*`: shadcn/ui components
- **`constants/`**: routes + query keys
  - `src/constants/apiRoutes.ts`
  - `src/constants/queryKeys.ts`
- **`providers/`**: app providers
  - `src/providers/QueryProvider.tsx` (QueryClient + TooltipProvider)
- **`types/`**: shared types that mirror backend DTOs

### Features implemented
- **Orders dashboard**
  - Grid + table view
  - Debounced search by **orderId** / **customerName**
  - Status filter + pagination
  - Click order to view animated status-history stepper
- **Scheduler logs dashboard**
  - Shows last run + list of runs
  - Status filter + pagination

