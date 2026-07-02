import type { OrderStatus } from '@/types'

interface StatusStyle {
  label: string
  className: string
  dotColor: string
}

const statusStyles: Record<string, StatusStyle> = {
  placed: {
    label: 'Placed',
    className:
      'border-sky-200 bg-sky-50 text-sky-700 dark:border-sky-500/30 dark:bg-sky-500/10 dark:text-sky-300',
    dotColor: 'bg-sky-500',
  },
  pending: {
    label: 'Pending',
    className:
      'border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-300',
    dotColor: 'bg-amber-500',
  },
  confirmed: {
    label: 'Confirmed',
    className:
      'border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-300',
    dotColor: 'bg-emerald-500',
  },
  processing: {
    label: 'Processing',
    className:
      'border-violet-200 bg-violet-50 text-violet-700 dark:border-violet-500/30 dark:bg-violet-500/10 dark:text-violet-300',
    dotColor: 'bg-violet-500',
  },
  ready_to_ship: {
    label: 'Ready to Ship',
    className:
      'border-cyan-200 bg-cyan-50 text-cyan-700 dark:border-cyan-500/30 dark:bg-cyan-500/10 dark:text-cyan-300',
    dotColor: 'bg-cyan-500',
  },
  shipped: {
    label: 'Shipped',
    className:
      'border-indigo-200 bg-indigo-50 text-indigo-700 dark:border-indigo-500/30 dark:bg-indigo-500/10 dark:text-indigo-300',
    dotColor: 'bg-indigo-500',
  },
  delivered: {
    label: 'Delivered',
    className:
      'border-green-200 bg-green-50 text-green-700 dark:border-green-500/30 dark:bg-green-500/10 dark:text-green-300',
    dotColor: 'bg-green-500',
  },
  cancelled: {
    label: 'Cancelled',
    className:
      'border-rose-200 bg-rose-50 text-rose-700 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-300',
    dotColor: 'bg-rose-500',
  },
}

const defaultStyle: StatusStyle = {
  label: 'Unknown',
  className:
    'border-border bg-muted text-muted-foreground dark:bg-muted/50',
  dotColor: 'bg-muted-foreground',
}

export function getOrderStatusStyle(status: OrderStatus | string): StatusStyle {
  return statusStyles[status] ?? {
    ...defaultStyle,
    label: status.replace(/_/g, ' ').replace(/\b\w/g, (char) => char.toUpperCase()),
  }
}

export const ORDER_STATUS_OPTIONS = [
  { value: 'all', label: 'All statuses' },
  { value: 'placed', label: 'Placed' },
  { value: 'pending', label: 'Pending' },
  { value: 'confirmed', label: 'Confirmed' },
  { value: 'processing', label: 'Processing' },
  { value: 'ready_to_ship', label: 'Ready to Ship' },
  { value: 'shipped', label: 'Shipped' },
  { value: 'delivered', label: 'Delivered' },
  { value: 'cancelled', label: 'Cancelled' },
] as const

export const PAGE_SIZE_OPTIONS = [6, 9, 12, 18] as const
