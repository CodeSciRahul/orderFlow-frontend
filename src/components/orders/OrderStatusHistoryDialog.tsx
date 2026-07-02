import { Check, Clock, History, Package, Sparkles } from 'lucide-react'
import { useMemo } from 'react'

import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Skeleton } from '@/components/ui/skeleton'
import { useFetchOrderStatusHistory } from '@/hooks/useFetchOrderStatusHistory'
import { buildStatusTimeline } from '@/lib/buildStatusTimeline'
import { formatDate } from '@/lib/format'
import { cn } from '@/lib/utils'
import type { Order } from '@/types'

import { OrderStatusBadge } from './OrderStatusBadge'
import { getOrderStatusStyle } from './orderStatusConfig'

interface OrderStatusHistoryDialogProps {
  order: Order | null
  open: boolean
  onOpenChange: (open: boolean) => void
}

function StatusStepNode({
  status,
  reachedAt,
  isCurrent,
  isCompleted,
  index,
  isLast,
}: {
  status: string
  reachedAt: string | null
  isCurrent: boolean
  isCompleted: boolean
  index: number
  isLast: boolean
}) {
  const { label, dotColor } = getOrderStatusStyle(status)

  return (
    <li
      className="status-step-item relative flex gap-4"
      style={{ animationDelay: `${index * 120}ms` }}
    >
      <div className="flex w-9 shrink-0 flex-col items-center">
        <span
          className={cn(
            'status-step-dot relative z-10 flex size-5 items-center justify-center rounded-full border-2 transition-all duration-500',
            isCurrent && [
              'border-primary bg-primary text-primary-foreground',
              'shadow-[0_0_0_4px_oklch(0.58_0.2_280/15%)]',
            ],
            isCompleted &&
              !isCurrent &&
              'border-primary/60 bg-primary/90 text-primary-foreground',
            !isCurrent &&
              !isCompleted &&
              'border-muted-foreground/30 bg-background',
          )}
        >
          {isCompleted && !isCurrent ? (
            <Check className="size-3 stroke-[3]" />
          ) : isCurrent ? (
            <Sparkles className="size-2.5" />
          ) : (
            <span className={cn('size-2 rounded-full', dotColor)} />
          )}
        </span>

        {!isLast && (
          <span
            className={cn(
              'status-step-connector mt-1.5 w-0.5 flex-1 min-h-12 rounded-full',
              'bg-gradient-to-b from-primary/60 via-primary/30 to-border/80',
            )}
            style={{ animationDelay: `${index * 120 + 80}ms` }}
          />
        )}
      </div>

      <div
        className={cn(
          'status-step-card mb-7 min-w-0 flex-1 rounded-2xl border p-4 transition-all duration-300',
          isCurrent
            ? 'border-primary/25 bg-gradient-to-br from-primary/10 via-primary/5 to-transparent shadow-md shadow-primary/10'
            : 'border-border/50 bg-card/50 hover:border-primary/15 hover:bg-card/80',
        )}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <OrderStatusBadge
            status={status}
            className={cn(
              'px-3 py-1 text-sm font-semibold',
              isCurrent && 'ring-2 ring-primary/25',
            )}
          />
          {isCurrent && (
            <span className="inline-flex items-center gap-1 rounded-full bg-primary/15 px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-primary uppercase">
              <span className="size-1.5 animate-pulse rounded-full bg-primary" />
              Current
            </span>
          )}
        </div>

        <p className="mt-2.5 text-sm font-semibold text-foreground">{label}</p>

        {reachedAt ? (
          <div className="mt-2 flex items-center gap-1.5 text-xs text-muted-foreground">
            <Clock className="size-3.5 shrink-0 text-primary/60" />
            <time dateTime={reachedAt}>{formatDate(reachedAt)}</time>
          </div>
        ) : index === 0 ? (
          <p className="mt-2 text-xs text-muted-foreground">Order placed</p>
        ) : null}
      </div>
    </li>
  )
}

function HistoryLoadingSkeleton() {
  return (
    <div className="space-y-0 py-2">
      {Array.from({ length: 3 }).map((_, index) => (
        <div key={index} className="flex gap-4 pb-7">
          <Skeleton className="size-5 shrink-0 rounded-full" />
          <Skeleton className="h-24 flex-1 rounded-2xl" />
        </div>
      ))}
    </div>
  )
}

export function OrderStatusHistoryDialog({
  order,
  open,
  onOpenChange,
}: OrderStatusHistoryDialogProps) {
  const { data, isLoading, isError, error, refetch } =
    useFetchOrderStatusHistory(open ? order?.orderId ?? null : null)

  const timelineSteps = useMemo(() => {
    if (!order) return []
    return buildStatusTimeline(
      data?.status ?? [],
      order.orderStatus,
      order.createdAt,
    )
  }, [data?.status, order])

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="history-dialog-content max-h-[88vh] overflow-hidden sm:max-w-md">
        <DialogHeader>
          <div className="flex items-start gap-3 pr-6">
            <div className="rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 p-3 text-primary shadow-inner">
              <History className="size-5" />
            </div>
            <div className="min-w-0 space-y-1">
              <DialogTitle className="text-lg">Status History</DialogTitle>
              <DialogDescription className="truncate font-mono text-xs text-primary/70">
                {order?.orderId}
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        {order && (
          <div className="rounded-2xl border border-primary/15 bg-gradient-to-br from-muted/50 via-background/80 to-primary/5 p-4">
            <div className="flex items-center gap-2.5 text-sm">
              <div className="rounded-lg bg-primary/10 p-1.5">
                <Package className="size-4 shrink-0 text-primary" />
              </div>
              <span className="truncate font-semibold text-foreground">
                {order.productName}
              </span>
            </div>
            <div className="mt-3 flex items-center gap-2 border-t border-border/40 pt-3">
              <span className="text-xs font-medium text-muted-foreground">
                Current status
              </span>
              <OrderStatusBadge status={order.orderStatus} />
            </div>
          </div>
        )}

        <div className="max-h-[min(52vh,440px)] overflow-y-auto px-1">
          {isLoading ? (
            <HistoryLoadingSkeleton />
          ) : isError ? (
            <div className="rounded-2xl border border-destructive/30 bg-destructive/5 p-5 text-center">
              <p className="text-sm font-medium text-destructive">
                Failed to load history
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                {error instanceof Error ? error.message : 'Something went wrong'}
              </p>
              <Button
                variant="outline"
                size="sm"
                className="mt-3"
                onClick={() => refetch()}
              >
                Retry
              </Button>
            </div>
          ) : timelineSteps.length === 0 ? (
            <div className="history-view-enter flex flex-col items-center justify-center rounded-2xl border border-dashed border-primary/20 bg-primary/5 py-12 text-center">
              <History className="mb-3 size-8 text-primary/40" />
              <p className="text-sm font-medium">No status changes yet</p>
            </div>
          ) : (
            <ol className="status-timeline relative py-3">
              {timelineSteps.map((step, index) => (
                <StatusStepNode
                  key={`${step.status}-${index}`}
                  status={step.status}
                  reachedAt={step.reachedAt}
                  isCurrent={step.isCurrent}
                  isCompleted={!step.isCurrent}
                  index={index}
                  isLast={index === timelineSteps.length - 1}
                />
              ))}
            </ol>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}
