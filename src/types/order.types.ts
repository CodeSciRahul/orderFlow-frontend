export const OrderStatus = {
  PLACED: 'placed',
  PENDING: 'pending',
  CONFIRMED: 'confirmed',
  PROCESSING: 'processing',
  READY_TO_SHIP: 'ready_to_ship',
  SHIPPED: 'shipped',
  DELIVERED: 'delivered',
  CANCELLED: 'cancelled',
} as const

export type OrderStatus = (typeof OrderStatus)[keyof typeof OrderStatus]

export interface Order {
  orderId: string
  customerName: string
  phoneNumber: string
  productName: string
  amount: number
  paymentStatus: string
  orderStatus: OrderStatus | string
  createdAt: string
  updatedAt: string
}

export interface GetOrdersParams {
  status?: OrderStatus | string
}

export interface CreateOrderPayload {
  customerName: string
  phoneNumber: string
  productName: string
  amount: number
}
