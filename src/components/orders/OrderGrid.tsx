import { ArrowUpRight, Package, Phone, User } from 'lucide-react'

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
import { getOrderStatusStyle } from './orderStatusConfig'

interface OrderGridProps {
  orders: Order[]
  animationKey: string
  onOrderClick: (order: Order) => void
}

export function OrderGrid({ orders, animationKey, onOrderClick }: OrderGridProps) {
  return (
    <div
      key={animationKey}
      className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3"
    >
      {orders.map((order, index) => {
        const statusStyle = getOrderStatusStyle(order.orderStatus)

        return (
          <Card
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
              'order-card-enter order-card-glow group relative cursor-pointer overflow-hidden rounded-2xl border-border/50 bg-card/70 shadow-md backdrop-blur-md transition-all duration-300',
              'hover:-translate-y-1.5 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/10',
              'focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:outline-none',
            )}
            style={{ animationDelay: `${index * 60}ms` }}
          >
            <div
              className={cn(
                'absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-primary/80 via-primary/40 to-transparent opacity-60 transition-opacity group-hover:opacity-100',
              )}
            />

            <CardHeader className="border-b border-border/40 pb-4">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0 space-y-1.5">
                  <CardTitle className="truncate font-mono text-sm font-semibold">
                    {order.orderId}
                  </CardTitle>
                  <CardDescription className="line-clamp-1 text-sm">
                    {order.productName}
                  </CardDescription>
                </div>
                <div className="rounded-xl bg-gradient-to-br from-primary/15 to-primary/5 p-2.5 text-primary transition-transform group-hover:scale-110">
                  <Package className="size-4" />
                </div>
              </div>
            </CardHeader>

            <CardContent className="space-y-3 pt-4">
              <div className="flex items-center gap-2.5 text-sm text-muted-foreground">
                <div className="rounded-md bg-muted/60 p-1">
                  <User className="size-3.5 shrink-0" />
                </div>
                <span className="truncate">{order.customerName}</span>
              </div>
              <div className="flex items-center gap-2.5 text-sm text-muted-foreground">
                <div className="rounded-md bg-muted/60 p-1">
                  <Phone className="size-3.5 shrink-0" />
                </div>
                <span>{order.phoneNumber}</span>
              </div>
              <div className="flex items-center justify-between pt-2">
                <span className="text-xl font-bold tracking-tight text-foreground">
                  {formatCurrency(order.amount)}
                </span>
                <span className="rounded-lg bg-muted/70 px-2.5 py-1 text-xs font-medium capitalize text-muted-foreground">
                  {order.paymentStatus}
                </span>
              </div>
            </CardContent>

            <CardFooter className="flex items-center justify-between gap-2 border-t border-border/40 bg-gradient-to-r from-muted/40 to-transparent">
              <OrderStatusBadge status={order.orderStatus} />
              <div className="flex items-center gap-2">
                <span className="text-xs text-muted-foreground">
                  {formatDate(order.createdAt)}
                </span>
                <ArrowUpRight className="size-3.5 text-primary opacity-0 transition-all group-hover:opacity-100" />
              </div>
            </CardFooter>

            <div
              className={cn(
                'pointer-events-none absolute -right-6 -bottom-6 size-24 rounded-full opacity-[0.07] blur-2xl',
                statusStyle.dotColor,
              )}
            />
          </Card>
        )
      })}
    </div>
  )
}
