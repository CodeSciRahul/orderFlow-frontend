import {
  LayoutGrid,
  List,
  PackageOpen,
  RefreshCw,
  Search,
} from 'lucide-react'
import { useMemo, useState } from 'react'

import { Button } from '@/components/ui/button'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Skeleton } from '@/components/ui/skeleton'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { useFetchOrders } from '@/hooks/useFetchOrders'
import { usePagination } from '@/hooks/usePagination'
import { cn } from '@/lib/utils'
import type { GetOrdersParams } from '@/types'

import { OrderGrid } from './OrderGrid'
import { OrderTable } from './OrderTable'
import {
  ORDER_STATUS_OPTIONS,
  PAGE_SIZE_OPTIONS,
} from './orderStatusConfig'
import { OrdersPagination } from './OrdersPagination'

type ViewMode = 'grid' | 'table'

function OrdersLoadingSkeleton({ view }: { view: ViewMode }) {
  if (view === 'table') {
    return (
      <div className="space-y-3 rounded-xl border border-border/60 bg-card/80 p-4">
        {Array.from({ length: 6 }).map((_, index) => (
          <Skeleton key={index} className="h-12 w-full" />
        ))}
      </div>
    )
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {Array.from({ length: 6 }).map((_, index) => (
        <Skeleton key={index} className="h-56 w-full rounded-xl" />
      ))}
    </div>
  )
}

function OrdersEmptyState() {
  return (
    <div className="order-view-enter flex flex-col items-center justify-center rounded-2xl border border-dashed border-border/70 bg-card/50 px-6 py-16 text-center backdrop-blur-sm">
      <div className="mb-4 rounded-2xl bg-primary/10 p-4 text-primary">
        <PackageOpen className="size-8" />
      </div>
      <h3 className="text-lg font-semibold">No orders found</h3>
      <p className="mt-2 max-w-sm text-sm text-muted-foreground">
        There are no orders matching your filters yet. Try adjusting the status
        filter or create a new order from the backend.
      </p>
    </div>
  )
}

export function OrdersPage() {
  const [view, setView] = useState<ViewMode>('grid')
  const [statusFilter, setStatusFilter] = useState('all')

  const queryParams = useMemo<GetOrdersParams | undefined>(
    () => (statusFilter === 'all' ? undefined : { status: statusFilter }),
    [statusFilter],
  )

  const { data: orders = [], isLoading, isError, error, refetch, isFetching } =
    useFetchOrders(queryParams)

  const {
    page,
    pageSize,
    totalPages,
    sliceRange,
    setPage,
    setPageSize,
    resetPage,
  } = usePagination({
    totalItems: orders.length,
    initialPageSize: 9,
  })

  const paginatedOrders = useMemo(
    () => orders.slice(sliceRange.start, sliceRange.end),
    [orders, sliceRange.end, sliceRange.start],
  )

  const animationKey = `${view}-${page}-${statusFilter}-${pageSize}`

  const handleStatusChange = (value: string | null) => {
    if (!value) return
    setStatusFilter(value)
    resetPage()
  }

  return (
    <div className="orders-page relative min-h-svh">
      <div className="orders-page-glow pointer-events-none absolute inset-x-0 top-0 h-72" />

      <div className="relative mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <header className="order-view-enter mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-2">
            <p className="text-sm font-medium tracking-widest text-primary uppercase">
              Order Management
            </p>
            <h1 className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
              Orders Dashboard
            </h1>
            <p className="max-w-2xl text-muted-foreground">
              Browse and track all customer orders in a responsive grid or
              detailed table view.
            </p>
          </div>

          <Button
            variant="outline"
            size="sm"
            onClick={() => refetch()}
            disabled={isFetching}
            className="shrink-0 gap-2 self-start sm:self-auto"
          >
            <RefreshCw
              className={cn('size-4', isFetching && 'animate-spin')}
            />
            Refresh
          </Button>
        </header>

        <section className="order-view-enter rounded-2xl border border-border/60 bg-card/70 p-4 shadow-xl shadow-primary/5 backdrop-blur-md sm:p-6">
          <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <Tabs
              value={view}
              onValueChange={(value) => {
                if (value === 'grid' || value === 'table') {
                  setView(value)
                  resetPage()
                }
              }}
            >
              <TabsList variant="line" className="h-9">
                <TabsTrigger value="grid" className="gap-2 px-3">
                  <LayoutGrid className="size-4" />
                  Grid
                </TabsTrigger>
                <TabsTrigger value="table" className="gap-2 px-3">
                  <List className="size-4" />
                  Table
                </TabsTrigger>
              </TabsList>
            </Tabs>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="flex items-center gap-2">
                <Search className="size-4 text-muted-foreground" />
                <Select value={statusFilter} onValueChange={handleStatusChange}>
                  <SelectTrigger className="w-full min-w-[180px] bg-background/80 sm:w-[200px]">
                    <SelectValue placeholder="Filter by status" />
                  </SelectTrigger>
                  <SelectContent>
                    {ORDER_STATUS_OPTIONS.map((option) => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <Select
                value={String(pageSize)}
                onValueChange={(value) => {
                  if (value) setPageSize(Number(value))
                }}
              >
                <SelectTrigger className="w-full min-w-[140px] bg-background/80 sm:w-[160px]">
                  <SelectValue placeholder="Per page" />
                </SelectTrigger>
                <SelectContent>
                  {PAGE_SIZE_OPTIONS.map((size) => (
                    <SelectItem key={size} value={String(size)}>
                      {size} per page
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {isLoading ? (
            <OrdersLoadingSkeleton view={view} />
          ) : isError ? (
            <div className="order-view-enter rounded-xl border border-destructive/30 bg-destructive/5 p-8 text-center">
              <p className="font-medium text-destructive">
                Failed to load orders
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
          ) : orders.length === 0 ? (
            <OrdersEmptyState />
          ) : (
            <>
              {view === 'grid' ? (
                <OrderGrid
                  orders={paginatedOrders}
                  animationKey={animationKey}
                />
              ) : (
                <OrderTable
                  orders={paginatedOrders}
                  animationKey={animationKey}
                />
              )}
            </>
          )}

          {!isLoading && !isError && orders.length > 0 && (
            <OrdersPagination
              className="mt-6"
              page={page}
              totalPages={totalPages}
              totalItems={orders.length}
              pageSize={pageSize}
              onPageChange={setPage}
            />
          )}
        </section>
      </div>
    </div>
  )
}
