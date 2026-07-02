export const apiRoutes = {
  health: '/health',
  orders: '/orders',
  orderStatusHistory: (orderId: string) =>
    `/order-status-history/${orderId}` as const,
} as const

