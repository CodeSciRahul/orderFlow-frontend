import { Package, Phone, User } from 'lucide-react'

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { formatCurrency, formatDate } from '@/lib/format'
import { cn } from '@/lib/utils'
import type { Order } from '@/types'

import { OrderStatusBadge } from './OrderStatusBadge'

interface OrderGridProps {
  orders: Order[]
  animationKey: string
}

export function OrderGrid({ orders, animationKey }: OrderGridProps) {
  return (
    <div
      key={animationKey}
      className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3"
    >
      {orders.map((order, index) => (
        <Card
          key={order.orderId}
          className={cn(
            'order-card-enter border-border/60 bg-card/80 shadow-sm backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/20 hover:shadow-lg hover:shadow-primary/5',
          )}
          style={{ animationDelay: `${index * 60}ms` }}
        >
          <CardHeader className="border-b border-border/50 pb-4">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0 space-y-1">
                <CardTitle className="truncate font-mono text-sm">
                  {order.orderId}
                </CardTitle>
                <CardDescription className="line-clamp-1">
                  {order.productName}
                </CardDescription>
              </div>
              <div className="rounded-lg bg-primary/10 p-2 text-primary">
                <Package className="size-4" />
              </div>
            </div>
          </CardHeader>

          <CardContent className="space-y-3 pt-4">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <User className="size-3.5 shrink-0" />
              <span className="truncate">{order.customerName}</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Phone className="size-3.5 shrink-0" />
              <span>{order.phoneNumber}</span>
            </div>
            <div className="flex items-center justify-between pt-1">
              <span className="text-lg font-semibold tracking-tight text-foreground">
                {formatCurrency(order.amount)}
              </span>
              <span className="rounded-md bg-muted px-2 py-0.5 text-xs capitalize text-muted-foreground">
                {order.paymentStatus}
              </span>
            </div>
          </CardContent>

          <CardFooter className="flex items-center justify-between gap-2 border-t border-border/50 bg-muted/30">
            <OrderStatusBadge status={order.orderStatus} />
            <span className="text-xs text-muted-foreground">
              {formatDate(order.createdAt)}
            </span>
          </CardFooter>
        </Card>
      ))}
    </div>
  )
}
