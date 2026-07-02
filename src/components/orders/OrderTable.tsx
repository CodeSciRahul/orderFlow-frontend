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

import { OrderStatusBadge } from './OrderStatusBadge'

interface OrderTableProps {
  orders: Order[]
  animationKey: string
}

export function OrderTable({ orders, animationKey }: OrderTableProps) {
  return (
    <div
      key={animationKey}
      className="order-view-enter overflow-hidden rounded-xl border border-border/60 bg-card/80 shadow-sm backdrop-blur-sm"
    >
      <Table>
        <TableHeader>
          <TableRow className="bg-muted/40 hover:bg-muted/40">
            <TableHead>Order ID</TableHead>
            <TableHead>Customer</TableHead>
            <TableHead>Product</TableHead>
            <TableHead>Amount</TableHead>
            <TableHead>Payment</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-right">Created</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {orders.map((order, index) => (
            <TableRow
              key={order.orderId}
              className={cn(
                'order-row-enter transition-colors',
                index % 2 === 0 ? 'bg-background/40' : 'bg-muted/20',
              )}
              style={{ animationDelay: `${index * 40}ms` }}
            >
              <TableCell className="font-mono text-xs font-medium">
                {order.orderId}
              </TableCell>
              <TableCell>
                <div className="font-medium">{order.customerName}</div>
                <div className="text-xs text-muted-foreground">
                  {order.phoneNumber}
                </div>
              </TableCell>
              <TableCell className="max-w-[200px] truncate">
                {order.productName}
              </TableCell>
              <TableCell className="font-semibold">
                {formatCurrency(order.amount)}
              </TableCell>
              <TableCell>
                <span className="capitalize text-muted-foreground">
                  {order.paymentStatus}
                </span>
              </TableCell>
              <TableCell>
                <OrderStatusBadge status={order.orderStatus} />
              </TableCell>
              <TableCell className="text-right text-muted-foreground">
                {formatDate(order.createdAt)}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
