import { cn } from '@/lib/utils'
import type { OrderStatus } from '@/types'

import { getOrderStatusStyle } from './orderStatusConfig'

interface OrderStatusBadgeProps {
  status: OrderStatus | string
  className?: string
}

export function OrderStatusBadge({ status, className }: OrderStatusBadgeProps) {
  const { label, className: statusClassName } = getOrderStatusStyle(status)

  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold tracking-wide shadow-sm transition-all duration-200',
        statusClassName,
        className,
      )}
    >
      {label}
    </span>
  )
}
