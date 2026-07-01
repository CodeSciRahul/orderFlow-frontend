import type { GetOrdersParams } from '@/types'

export const queryKeys = {
  orders: {
    all: ['orders'] as const,
    lists: () => [...queryKeys.orders.all, 'list'] as const,
    list: (params?: GetOrdersParams) =>
      [...queryKeys.orders.lists(), params ?? {}] as const,
  },
} as const
