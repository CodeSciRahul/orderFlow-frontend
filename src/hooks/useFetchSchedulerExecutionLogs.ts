import { useQuery } from '@tanstack/react-query'

import { queryKeys } from '@/constants/queryKeys'
import {
  fetchSchedulerExecutionLogs,
  type FetchSchedulerExecutionLogsParams,
} from '@/services/fetchSchedulerExecutionLogs'

export function useFetchSchedulerExecutionLogs(
  params?: FetchSchedulerExecutionLogsParams,
) {
  return useQuery({
    queryKey: queryKeys.schedulerExecutionLogs.list(params),
    queryFn: () => fetchSchedulerExecutionLogs(params),
  })
}

