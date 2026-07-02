import {
  IndianRupee,
  LayoutGrid,
  List,
  PackageOpen,
  RefreshCw,
  Search,
  ShoppingBag,
  TrendingUp,
} from 'lucide-react'
import { useMemo, useState, type ReactNode } from 'react'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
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
import { useDebouncedValue } from '@/hooks/useDebouncedValue'
import { usePagination } from '@/hooks/usePagination'
import { formatCurrency } from '@/lib/format'
import { cn } from '@/lib/utils'
import type { GetOrdersParams, Order } from '@/types'

import { OrderGrid } from './OrderGrid'
import { OrderStatusHistoryDialog } from './OrderStatusHistoryDialog'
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
      <div className="space-y-3 rounded-2xl border border-border/40 bg-card/50 p-4">
        {Array.from({ length: 6 }).map((_, index) => (
          <Skeleton key={index} className="h-12 w-full rounded-lg" />
        ))}
      </div>
    )
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {Array.from({ length: 6 }).map((_, index) => (
        <Skeleton key={index} className="h-56 w-full rounded-2xl" />
      ))}
    </div>
  )
}

function OrdersEmptyState() {
  return (
    <div className="order-view-enter flex flex-col items-center justify-center rounded-2xl border border-dashed border-primary/20 bg-linear-to-br from-primary/5 to-transparent px-6 py-20 text-center">
      <div className="mb-5 rounded-2xl bg-linear-to-br from-primary/20 to-primary/5 p-5 text-primary shadow-lg shadow-primary/10">
        <PackageOpen className="size-10" />
      </div>
      <h3 className="text-xl font-semibold">No orders found</h3>
      <p className="mt-2 max-w-sm text-sm text-muted-foreground">
        There are no orders matching your filters yet. Try adjusting the status
        filter or create a new order.
      </p>
    </div>
  )
}

interface StatCardProps {
  label: string
  value: string
  icon: ReactNode
  accent?: string
}

function StatCard({ label, value, icon, accent }: StatCardProps) {
  return (
    <div className="stat-card order-view-enter rounded-2xl p-4">
      <div className="flex items-start justify-between gap-3">
        <div className="space-y-1">
          <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
            {label}
          </p>
          <p className="text-2xl font-bold tracking-tight">{value}</p>
        </div>
        <div
          className={cn(
            'rounded-xl bg-primary/10 p-2.5 text-primary',
            accent,
          )}
        >
          {icon}
        </div>
      </div>
    </div>
  )
}

export function OrdersPage() {
  const [view, setView] = useState<ViewMode>('grid')
  const [statusFilter, setStatusFilter] = useState('all')
  const [searchText, setSearchText] = useState('')
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null)
  const [historyOpen, setHistoryOpen] = useState(false)

  const debouncedSearchText = useDebouncedValue(searchText, 300)

  const queryParams = useMemo<GetOrdersParams | undefined>(
    () => (statusFilter === 'all' ? undefined : { status: statusFilter }),
    [statusFilter],
  )

  const { data: orders = [], isLoading, isError, error, refetch, isFetching } =
    useFetchOrders(queryParams)

  const filteredOrders = useMemo(() => {
    const query = debouncedSearchText.trim().toLowerCase()
    if (!query) return orders

    return orders.filter((order) => {
      const orderId = order.orderId.toLowerCase()
      const customerName = order.customerName.toLowerCase()
      return orderId.includes(query) || customerName.includes(query)
    })
  }, [debouncedSearchText, orders])

  const stats = useMemo(() => {
    const totalRevenue = filteredOrders.reduce((sum, o) => sum + o.amount, 0)
    const processingCount = filteredOrders.filter(
      (o) => o.orderStatus === 'processing',
    ).length
    const deliveredCount = filteredOrders.filter(
      (o) => o.orderStatus === 'delivered',
    ).length

    return { totalRevenue, processingCount, deliveredCount }
  }, [filteredOrders])

  const {
    page,
    pageSize,
    totalPages,
    sliceRange,
    setPage,
    setPageSize,
    resetPage,
  } = usePagination({
    totalItems: filteredOrders.length,
    initialPageSize: 9,
  })

  const paginatedOrders = useMemo(
    () => filteredOrders.slice(sliceRange.start, sliceRange.end),
    [filteredOrders, sliceRange.end, sliceRange.start],
  )

  const animationKey = `${view}-${page}-${statusFilter}-${pageSize}-${debouncedSearchText}`

  const handleStatusChange = (value: string | null) => {
    if (!value) return
    setStatusFilter(value)
    resetPage()
  }

  const handleOrderClick = (order: Order) => {
    setSelectedOrder(order)
    setHistoryOpen(true)
  }

  const handleHistoryOpenChange = (open: boolean) => {
    setHistoryOpen(open)
    if (!open) {
      setSelectedOrder(null)
    }
  }

  return (
    <div className="orders-page relative min-h-svh overflow-hidden">
      <div className="orders-page-glow pointer-events-none absolute inset-x-0 top-0 h-80" />
      <div className="floating-orb floating-orb-1" />
      <div className="floating-orb floating-orb-2" />
      <div className="floating-orb floating-orb-3" />

      <div className="relative mx-auto max-w-7xl px-4 pb-10 pt-6 sm:px-6 lg:px-8">
        <header className="order-view-enter mb-8">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-xs font-semibold tracking-widest text-primary uppercase">
                <ShoppingBag className="size-3.5" />
                OrderFlow
              </div>
              <h1 className="font-heading text-4xl font-bold tracking-tight sm:text-5xl">
                <span className="gradient-text">Orders</span>{' '}
                <span className="text-foreground">Dashboard</span>
              </h1>
              <p className="max-w-xl text-base text-muted-foreground">
                Track, filter, and explore order status history in a beautiful
                real-time view.
              </p>
            </div>

            <Button
              variant="outline"
              size="sm"
              onClick={() => refetch()}
              disabled={isFetching}
              className="shrink-0 gap-2 self-start border-primary/20 bg-background/60 backdrop-blur-sm hover:border-primary/40 hover:bg-primary/5 sm:self-auto"
            >
              <RefreshCw
                className={cn('size-4', isFetching && 'animate-spin')}
              />
              Refresh
            </Button>
          </div>

          {!isLoading && !isError && filteredOrders.length > 0 && (
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <StatCard
                label="Total Orders"
                value={String(filteredOrders.length)}
                icon={<ShoppingBag className="size-5" />}
              />
              <StatCard
                label="Total Revenue"
                value={formatCurrency(stats.totalRevenue)}
                icon={<IndianRupee className="size-5" />}
                accent="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
              />
              <StatCard
                label="Processing"
                value={String(stats.processingCount)}
                icon={<TrendingUp className="size-5" />}
                accent="bg-violet-500/10 text-violet-600 dark:text-violet-400"
              />
              <StatCard
                label="Delivered"
                value={String(stats.deliveredCount)}
                icon={<PackageOpen className="size-5" />}
                accent="bg-green-500/10 text-green-600 dark:text-green-400"
              />
            </div>
          )}
        </header>

        <section className="glass-panel order-view-enter rounded-3xl p-4 sm:p-6">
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
              <TabsList className="h-10 rounded-xl bg-muted/60 p-1">
                <TabsTrigger
                  value="grid"
                  className="gap-2 rounded-lg px-4 data-active:bg-background data-active:shadow-sm"
                >
                  <LayoutGrid className="size-4" />
                  Grid
                </TabsTrigger>
                <TabsTrigger
                  value="table"
                  className="gap-2 rounded-lg px-4 data-active:bg-background data-active:shadow-sm"
                >
                  <List className="size-4" />
                  Table
                </TabsTrigger>
              </TabsList>
            </Tabs>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="flex w-full items-center gap-2 rounded-xl border border-border/50 bg-background/50 px-3 py-1 sm:w-[280px]">
                <Search className="size-4 text-primary/70" />
                <Input
                  value={searchText}
                  onChange={(event) => {
                    setSearchText(event.target.value)
                    resetPage()
                  }}
                  placeholder="Search order ID or customer..."
                  className="h-9 border-0 bg-transparent text-sm shadow-none focus-visible:ring-0 focus-visible:ring-offset-0"
                />
                {searchText.length > 0 && (
                  <button
                    type="button"
                    className="rounded-md px-2 py-1 text-xs font-semibold text-muted-foreground transition-colors hover:text-foreground"
                    onClick={() => {
                      setSearchText('')
                      resetPage()
                    }}
                  >
                    Clear
                  </button>
                )}
              </div>
              <div className="flex items-center gap-2 rounded-xl border border-border/50 bg-background/50 px-3 py-1">
                <Search className="size-4 text-primary/70" />
                <Select value={statusFilter} onValueChange={handleStatusChange}>
                  <SelectTrigger className="w-full min-w-[180px] border-0 bg-transparent shadow-none sm:w-[200px]">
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
                <SelectTrigger className="w-full min-w-[140px] rounded-xl border-border/50 bg-background/50 sm:w-[160px]">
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
            <div className="order-view-enter rounded-2xl border border-destructive/30 bg-destructive/5 p-8 text-center">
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
          ) : filteredOrders.length === 0 ? (
            <OrdersEmptyState />
          ) : (
            <>
              {view === 'grid' ? (
                <OrderGrid
                  orders={paginatedOrders}
                  animationKey={animationKey}
                  onOrderClick={handleOrderClick}
                />
              ) : (
                <OrderTable
                  orders={paginatedOrders}
                  animationKey={animationKey}
                  onOrderClick={handleOrderClick}
                />
              )}
            </>
          )}

          {!isLoading && !isError && filteredOrders.length > 0 && (
            <OrdersPagination
              className="mt-6 rounded-xl bg-muted/30 px-4 py-3"
              page={page}
              totalPages={totalPages}
              totalItems={filteredOrders.length}
              pageSize={pageSize}
              onPageChange={setPage}
            />
          )}
        </section>
      </div>

      <OrderStatusHistoryDialog
        order={selectedOrder}
        open={historyOpen}
        onOpenChange={handleHistoryOpenChange}
      />
    </div>
  )
}
