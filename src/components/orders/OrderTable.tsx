import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { formatCurrency, formatDate } from '@/lib/format'
import { cn } from '@/lib/utils'
import type { Order } from '@/types'
import { ChevronRight } from 'lucide-react'

import { OrderStatusBadge } from './OrderStatusBadge'

interface OrderTableProps {
  orders: Order[]
  animationKey: string
  onOrderClick: (order: Order) => void
}

export function OrderTable({ orders, animationKey, onOrderClick }: OrderTableProps) {
  return (
    <div
      key={animationKey}
      className="order-view-enter overflow-hidden rounded-2xl border border-border/50 bg-card/60 shadow-md backdrop-blur-md"
    >
      <Table>
        <TableHeader>
          <TableRow className="border-border/40 bg-gradient-to-r from-primary/8 via-primary/4 to-transparent hover:bg-primary/8">
            <TableHead className="font-semibold text-foreground">
              Order ID
            </TableHead>
            <TableHead className="font-semibold text-foreground">
              Customer
            </TableHead>
            <TableHead className="font-semibold text-foreground">
              Product
            </TableHead>
            <TableHead className="font-semibold text-foreground">
              Amount
            </TableHead>
            <TableHead className="font-semibold text-foreground">
              Payment
            </TableHead>
            <TableHead className="font-semibold text-foreground">
              Status
            </TableHead>
            <TableHead className="text-right font-semibold text-foreground">
              Created
            </TableHead>
            <TableHead className="w-8" />
          </TableRow>
        </TableHeader>
        <TableBody>
          {orders.map((order, index) => (
            <TableRow
              key={order.orderId}
              role="button"
              tabIndex={0}
              onClick={() => onOrderClick(order)}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault()
                  onOrderClick(order)
                }
              }}
              className={cn(
                'order-row-enter group cursor-pointer border-border/30 transition-all duration-200',
                'hover:bg-primary/6 focus-visible:bg-primary/6 focus-visible:outline-none',
                index % 2 === 0 ? 'bg-background/30' : 'bg-muted/15',
              )}
              style={{ animationDelay: `${index * 40}ms` }}
            >
              <TableCell className="font-mono text-xs font-semibold text-primary">
                {order.orderId}
              </TableCell>
              <TableCell>
                <div className="font-medium">{order.customerName}</div>
                <div className="text-xs text-muted-foreground">
                  {order.phoneNumber}
                </div>
              </TableCell>
              <TableCell className="max-w-[200px] truncate font-medium">
                {order.productName}
              </TableCell>
              <TableCell className="text-base font-bold">
                {formatCurrency(order.amount)}
              </TableCell>
              <TableCell>
                <span className="rounded-md bg-muted/60 px-2 py-0.5 text-xs font-medium capitalize text-muted-foreground">
                  {order.paymentStatus}
                </span>
              </TableCell>
              <TableCell>
                <OrderStatusBadge status={order.orderStatus} />
              </TableCell>
              <TableCell className="text-right text-sm text-muted-foreground">
                {formatDate(order.createdAt)}
              </TableCell>
              <TableCell>
                <ChevronRight className="size-4 text-primary opacity-0 transition-opacity group-hover:opacity-100" />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
