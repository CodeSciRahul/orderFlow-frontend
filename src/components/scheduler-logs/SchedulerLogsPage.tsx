import {
  Activity,
  CalendarClock,
  RefreshCw,
  ShieldAlert,
  Timer,
} from 'lucide-react'
import { useMemo, useState } from 'react'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Skeleton } from '@/components/ui/skeleton'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { useFetchLastSchedulerExecutionLog } from '@/hooks/useFetchLastSchedulerExecutionLog'
import { useFetchSchedulerExecutionLogs } from '@/hooks/useFetchSchedulerExecutionLogs'
import { usePagination } from '@/hooks/usePagination'
import { formatDate } from '@/lib/format'
import { cn } from '@/lib/utils'
import type { SchedulerExecutionLog } from '@/types'

const STATUS_OPTIONS = [
  { value: 'all', label: 'All statuses' },
  { value: 'running', label: 'Running' },
  { value: 'success', label: 'Success' },
  { value: 'partial_failure', label: 'Partial failure' },
  { value: 'failed', label: 'Failed' },
] as const

function getStatusVariant(status: string): React.ComponentProps<typeof Badge>['variant'] {
  if (status === 'success') return 'secondary'
  if (status === 'running') return 'outline'
  if (status === 'partial_failure') return 'destructive'
  if (status === 'failed') return 'destructive'
  return 'outline'
}

function formatDuration(ms: number): string {
  if (ms < 1000) return `${ms}ms`
  const seconds = Math.round(ms / 100) / 10
  return `${seconds}s`
}

function LogsLoadingSkeleton() {
  return (
    <div className="space-y-3 rounded-2xl border border-border/40 bg-card/50 p-4">
      {Array.from({ length: 8 }).map((_, index) => (
        <Skeleton key={index} className="h-11 w-full rounded-lg" />
      ))}
    </div>
  )
}

export function SchedulerLogsPage() {
  const [statusFilter, setStatusFilter] = useState('all')

  const queryParams = useMemo(
    () =>
      statusFilter === 'all' ? undefined : { executionStatus: statusFilter },
    [statusFilter],
  )

  const {
    data: logs = [],
    isLoading,
    isError,
    error,
    refetch,
    isFetching,
  } = useFetchSchedulerExecutionLogs(queryParams)

  const lastLogQuery = useFetchLastSchedulerExecutionLog()

  const { page, pageSize, totalPages, sliceRange, setPage, setPageSize } =
    usePagination({
      totalItems: logs.length,
      initialPageSize: 10,
    })

  const paginatedLogs = useMemo(
    () => logs.slice(sliceRange.start, sliceRange.end),
    [logs, sliceRange.end, sliceRange.start],
  )

  const totalUpdated = useMemo(
    () => logs.reduce((sum, item) => sum + item.updatedOrders, 0),
    [logs],
  )

  return (
    <div className="orders-page relative min-h-svh overflow-hidden">
      <div className="orders-page-glow pointer-events-none absolute inset-x-0 top-0 h-80" />
      <div className="floating-orb floating-orb-1" />
      <div className="floating-orb floating-orb-2" />
      <div className="floating-orb floating-orb-3" />

      <div className="relative mx-auto max-w-7xl px-4 pb-10 pt-6 sm:px-6 lg:px-8">
        <header className="order-view-enter mb-8 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-xs font-semibold tracking-widest text-primary uppercase">
              <Activity className="size-3.5" />
              Scheduler
            </div>
            <h1 className="font-heading text-4xl font-bold tracking-tight sm:text-5xl">
              <span className="gradient-text">Scheduler</span>{' '}
              <span className="text-foreground">Logs</span>
            </h1>
            <p className="max-w-xl text-base text-muted-foreground">
              Monitor automated status transitions and execution outcomes.
            </p>
          </div>

          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              refetch()
              void lastLogQuery.refetch()
            }}
            disabled={isFetching}
            className="shrink-0 gap-2 self-start border-primary/20 bg-background/60 backdrop-blur-sm hover:border-primary/40 hover:bg-primary/5 sm:self-auto"
          >
            <RefreshCw className={cn('size-4', isFetching && 'animate-spin')} />
            Refresh
          </Button>
        </header>

        <section className="glass-panel order-view-enter rounded-3xl p-4 sm:p-6">
          <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-col gap-2">
              <p className="text-sm font-semibold text-foreground">
                Latest execution
              </p>
              {lastLogQuery.isLoading ? (
                <Skeleton className="h-10 w-72 rounded-xl" />
              ) : lastLogQuery.isError ? (
                <div className="flex items-center gap-2 rounded-xl border border-destructive/30 bg-destructive/5 px-3 py-2 text-sm text-destructive">
                  <ShieldAlert className="size-4" />
                  Unable to load last log
                </div>
              ) : lastLogQuery.data ? (
                <div className="flex flex-wrap items-center gap-2 rounded-xl border border-border/50 bg-background/50 px-3 py-2">
                  <Badge variant={getStatusVariant(lastLogQuery.data.executionStatus)}>
                    {String(lastLogQuery.data.executionStatus).replace('_', ' ')}
                  </Badge>
                  <span className="text-sm text-muted-foreground">
                    {formatDate(String(lastLogQuery.data.startedAt))}
                  </span>
                  <span className="text-sm text-muted-foreground">•</span>
                  <span className="text-sm text-muted-foreground">
                    updated {lastLogQuery.data.updatedOrders} / checked{' '}
                    {lastLogQuery.data.checkedOrders}
                  </span>
                </div>
              ) : null}
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="rounded-xl border border-border/50 bg-background/50 px-3 py-1">
                <Select
                  value={statusFilter}
                  onValueChange={(value) => {
                    if (!value) return
                    setStatusFilter(value)
                    setPage(1)
                  }}
                >
                  <SelectTrigger className="min-w-[190px] border-0 bg-transparent shadow-none">
                    <SelectValue placeholder="Filter by status" />
                  </SelectTrigger>
                  <SelectContent>
                    {STATUS_OPTIONS.map((option) => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="rounded-xl border border-border/50 bg-background/50 px-3 py-1">
                <Select
                  value={String(pageSize)}
                  onValueChange={(value) => {
                    if (value) setPageSize(Number(value))
                  }}
                >
                  <SelectTrigger className="min-w-[150px] border-0 bg-transparent shadow-none">
                    <SelectValue placeholder="Per page" />
                  </SelectTrigger>
                  <SelectContent>
                    {[10, 20, 30].map((size) => (
                      <SelectItem key={size} value={String(size)}>
                        {size} per page
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          {isLoading ? (
            <LogsLoadingSkeleton />
          ) : isError ? (
            <div className="order-view-enter rounded-2xl border border-destructive/30 bg-destructive/5 p-8 text-center">
              <p className="font-medium text-destructive">
                Failed to load scheduler logs
              </p>
              <p className="mt-2 text-sm text-muted-foreground">
                {error instanceof Error ? error.message : 'Something went wrong'}
              </p>
              <Button
                variant="outline"
                size="sm"
                className="mt-4"
                onClick={() => refetch()}
              >
                Try again
              </Button>
            </div>
          ) : logs.length === 0 ? (
            <div className="order-view-enter rounded-2xl border border-dashed border-primary/20 bg-primary/5 px-6 py-20 text-center">
              <div className="mx-auto mb-4 flex size-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                <CalendarClock className="size-7" />
              </div>
              <h3 className="text-xl font-semibold">No logs yet</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Logs will appear after the scheduler runs and persists an
                execution record.
              </p>
            </div>
          ) : (
            <>
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <p className="text-sm text-muted-foreground">
                  Total updated across results:{' '}
                  <span className="font-semibold text-foreground">
                    {totalUpdated}
                  </span>
                </p>
              </div>

              <div className="overflow-hidden rounded-2xl border border-border/50 bg-card/60 shadow-md backdrop-blur-md">
                <Table>
                  <TableHeader>
                    <TableRow className="border-border/40 bg-linear-to-r from-primary/8 via-primary/4 to-transparent hover:bg-primary/8">
                      <TableHead className="font-semibold text-foreground">
                        Started
                      </TableHead>
                      <TableHead className="font-semibold text-foreground">
                        Status
                      </TableHead>
                      <TableHead className="font-semibold text-foreground">
                        Checked
                      </TableHead>
                      <TableHead className="font-semibold text-foreground">
                        Updated
                      </TableHead>
                      <TableHead className="font-semibold text-foreground">
                        Failed
                      </TableHead>
                      <TableHead className="font-semibold text-foreground">
                        Runtime
                      </TableHead>
                      <TableHead className="text-right font-semibold text-foreground">
                        Duration
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {paginatedLogs.map((log, index) => (
                      <SchedulerLogRow
                        key={log.id}
                        log={log}
                        style={{ animationDelay: `${index * 40}ms` }}
                      />
                    ))}
                  </TableBody>
                </Table>
              </div>

              <div className="mt-6 rounded-xl bg-muted/30 px-4 py-3">
                <SchedulerLogsPagination
                  page={page}
                  totalPages={totalPages}
                  totalItems={logs.length}
                  pageSize={pageSize}
                  onPageChange={setPage}
                />
              </div>
            </>
          )}
        </section>
      </div>
    </div>
  )
}

function SchedulerLogRow({
  log,
  style,
}: {
  log: SchedulerExecutionLog
  style?: React.CSSProperties
}) {
  return (
    <TableRow
      className="order-row-enter border-border/30 bg-background/20"
      style={style}
    >
      <TableCell className="text-sm text-muted-foreground">
        {formatDate(String(log.startedAt))}
      </TableCell>
      <TableCell>
        <Badge variant={getStatusVariant(String(log.executionStatus))}>
          {String(log.executionStatus).replace('_', ' ')}
        </Badge>
      </TableCell>
      <TableCell className="font-semibold">{log.checkedOrders}</TableCell>
      <TableCell className="font-semibold text-emerald-600 dark:text-emerald-400">
        {log.updatedOrders}
      </TableCell>
      <TableCell className="font-semibold text-rose-600 dark:text-rose-400">
        {log.failedOrders}
      </TableCell>
      <TableCell className="text-sm text-muted-foreground">
        {formatDuration(log.executionTime)}
      </TableCell>
      <TableCell className="text-right">
        <Tooltip>
          <TooltipTrigger className="inline-flex items-center justify-end gap-1 text-sm font-semibold text-foreground">
            <Timer className="size-4 text-primary/70" />
            {log.completedAt
              ? formatDuration(
                  Math.max(
                    0,
                    new Date(log.completedAt).getTime() -
                      new Date(log.startedAt).getTime(),
                  ),
                )
              : '—'}
          </TooltipTrigger>
          <TooltipContent>
            completedAt: {log.completedAt ? formatDate(String(log.completedAt)) : 'null'}
          </TooltipContent>
        </Tooltip>
      </TableCell>
    </TableRow>
  )
}

function SchedulerLogsPagination({
  page,
  totalPages,
  totalItems,
  pageSize,
  onPageChange,
}: {
  page: number
  totalPages: number
  totalItems: number
  pageSize: number
  onPageChange: (page: number) => void
}) {
  const rangeStart = totalItems === 0 ? 0 : (page - 1) * pageSize + 1
  const rangeEnd = Math.min(page * pageSize, totalItems)

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <p className="text-sm text-muted-foreground">
        Showing{' '}
        <span className="font-medium text-foreground">
          {rangeStart}–{rangeEnd}
        </span>{' '}
        of <span className="font-medium text-foreground">{totalItems}</span>{' '}
        runs
      </p>
      <div className="flex items-center justify-end gap-2">
        <Button
          variant="outline"
          size="sm"
          onClick={() => onPageChange(page - 1)}
          disabled={page <= 1}
        >
          Previous
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={() => onPageChange(page + 1)}
          disabled={page >= totalPages}
        >
          Next
        </Button>
      </div>
    </div>
  )
}

