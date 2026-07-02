import { apiClient, unwrapResponse } from '@/api'
import { apiRoutes } from '@/constants/apiRoutes'
import type { ApiResponse, OrderStatusHistory } from '@/types'

export async function fetchOrderStatusHistory(
  orderId: string,
): Promise<OrderStatusHistory> {
  const { data } = await apiClient.get<ApiResponse<OrderStatusHistory>>(
    apiRoutes.orderStatusHistory(orderId),
  )

  return unwrapResponse(data)
}
