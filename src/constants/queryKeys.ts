import type { GetOrdersParams } from '@/types'

export const queryKeys = {
  orders: {
    all: ['orders'] as const,
    lists: () => [...queryKeys.orders.all, 'list'] as const,
    list: (params?: GetOrdersParams) =>
      [...queryKeys.orders.lists(), params ?? {}] as const,
  },
  orderStatusHistory: {
    all: ['orderStatusHistory'] as const,
    details: () => [...queryKeys.orderStatusHistory.all, 'detail'] as const,
    detail: (orderId: string) =>
      [...queryKeys.orderStatusHistory.details(), orderId] as const,
  },
  schedulerExecutionLogs: {
    all: ['schedulerExecutionLogs'] as const,
    lists: () => [...queryKeys.schedulerExecutionLogs.all, 'list'] as const,
    list: (filters?: unknown) =>
      [...queryKeys.schedulerExecutionLogs.lists(), filters ?? {}] as const,
    last: () => [...queryKeys.schedulerExecutionLogs.all, 'last'] as const,
  },
} as const
