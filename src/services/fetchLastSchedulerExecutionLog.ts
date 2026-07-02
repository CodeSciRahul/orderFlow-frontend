import { apiClient, unwrapResponse } from '@/api'
import { apiRoutes } from '@/constants/apiRoutes'
import type { ApiResponse, SchedulerExecutionLog } from '@/types'

export async function fetchLastSchedulerExecutionLog(): Promise<SchedulerExecutionLog> {
  const { data } = await apiClient.get<ApiResponse<SchedulerExecutionLog>>(
    apiRoutes.schedulerExecutionLogsLast,
  )

  return unwrapResponse(data)
}

