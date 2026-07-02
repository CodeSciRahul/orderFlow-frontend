export type ExecutionStatus =
  | 'running'
  | 'success'
  | 'partial_failure'
  | 'failed'

export interface SchedulerExecutionLog {
  id: string
  startedAt: string
  completedAt: string | null
  checkedOrders: number
  updatedOrders: number
  failedOrders: number
  executionStatus: ExecutionStatus | string
  executionTime: number
}

