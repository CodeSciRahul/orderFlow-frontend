import type { OrderStatus } from './order.types'

export interface OrderStatusHistoryItem {
  fromStatus: OrderStatus | string | null
  toStatus: OrderStatus | string
  changedAt: string
}

export interface OrderStatusHistory {
  orderId: string
  status: OrderStatusHistoryItem[]
}
