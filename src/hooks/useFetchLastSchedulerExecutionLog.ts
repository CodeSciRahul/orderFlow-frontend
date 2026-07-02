import { useQuery } from '@tanstack/react-query'

import { queryKeys } from '@/constants/queryKeys'
import { fetchLastSchedulerExecutionLog } from '@/services/fetchLastSchedulerExecutionLog'

export function useFetchLastSchedulerExecutionLog() {
  return useQuery({
    queryKey: queryKeys.schedulerExecutionLogs.last(),
    queryFn: fetchLastSchedulerExecutionLog,
    retry: 0,
  })
}

