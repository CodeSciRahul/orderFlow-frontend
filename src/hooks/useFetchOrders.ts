import { useQuery } from '@tanstack/react-query'

import { queryKeys } from '@/constants/queryKeys'
import { fetchOrders } from '@/services/fetchOrders'
import type { GetOrdersParams } from '@/types'

export function useFetchOrders(params?: GetOrdersParams) {
  return useQuery({
    queryKey: queryKeys.orders.list(params),
    queryFn: () => fetchOrders(params),
  })
}
