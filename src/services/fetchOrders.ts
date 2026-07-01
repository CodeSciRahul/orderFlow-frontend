import { apiClient, unwrapResponse } from '@/api'
import { apiRoutes } from '@/constants/apiRoutes'
import type { ApiResponse, GetOrdersParams, Order } from '@/types'

export async function fetchOrders(params?: GetOrdersParams): Promise<Order[]> {
  const { data } = await apiClient.get<ApiResponse<Order[]>>(apiRoutes.orders, {
    params,
  })

  return unwrapResponse(data)
}
