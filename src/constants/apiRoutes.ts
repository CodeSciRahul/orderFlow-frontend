export const apiRoutes = {
  health: '/health',
  orders: '/orders',
  orderStatusHistory: (orderId: string) =>
    `/order-status-history/${orderId}` as const,
  schedulerExecutionLogs: '/scheduler-execution-logs',
  schedulerExecutionLogsLast: '/scheduler-execution-logs/last',
} as const

