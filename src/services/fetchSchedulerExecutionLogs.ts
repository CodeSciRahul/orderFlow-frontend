import { apiClient, unwrapResponse } from '@/api'
import { apiRoutes } from '@/constants/apiRoutes'
import type { ApiResponse, SchedulerExecutionLog } from '@/types'

export interface FetchSchedulerExecutionLogsParams {
  executionStatus?: string
  fromDate?: string
  toDate?: string
}

export async function fetchSchedulerExecutionLogs(
  params?: FetchSchedulerExecutionLogsParams,
): Promise<SchedulerExecutionLog[]> {
  const { data } = await apiClient.get<ApiResponse<SchedulerExecutionLog[]>>(
    apiRoutes.schedulerExecutionLogs,
    { params },
  )

  return unwrapResponse(data)
}

