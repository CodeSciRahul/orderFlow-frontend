import { useQuery } from '@tanstack/react-query'

import { queryKeys } from '@/constants/queryKeys'
import { fetchOrderStatusHistory } from '@/services/fetchOrderStatusHistory'

export function useFetchOrderStatusHistory(orderId: string | null) {
  return useQuery({
    queryKey: queryKeys.orderStatusHistory.detail(orderId ?? ''),
    queryFn: () => fetchOrderStatusHistory(orderId!),
    enabled: Boolean(orderId),
  })
}
