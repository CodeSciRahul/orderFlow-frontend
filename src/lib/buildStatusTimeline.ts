import type { OrderStatusHistoryItem } from '@/types'

export interface StatusTimelineStep {
  status: string
  reachedAt: string | null
  isCurrent: boolean
}

export function buildStatusTimeline(
  history: OrderStatusHistoryItem[],
  currentStatus: string,
  orderCreatedAt?: string,
): StatusTimelineStep[] {
  if (history.length === 0) {
    return [
      {
        status: currentStatus,
        reachedAt: orderCreatedAt ?? null,
        isCurrent: true,
      },
    ]
  }

  const sorted = [...history].sort(
    (a, b) => new Date(a.changedAt).getTime() - new Date(b.changedAt).getTime(),
  )

  const steps: StatusTimelineStep[] = []

  const first = sorted[0]
  if (first.fromStatus) {
    steps.push({
      status: first.fromStatus,
      reachedAt: orderCreatedAt ?? null,
      isCurrent: false,
    })
  }

  for (const item of sorted) {
    const lastStep = steps[steps.length - 1]
    if (!lastStep || lastStep.status !== item.toStatus) {
      steps.push({
        status: item.toStatus,
        reachedAt: item.changedAt,
        isCurrent: false,
      })
    }
  }

  if (steps.length === 0 || steps[steps.length - 1].status !== currentStatus) {
    steps.push({
      status: currentStatus,
      reachedAt: null,
      isCurrent: true,
    })
  }

  steps.forEach((step, index) => {
    step.isCurrent = index === steps.length - 1
  })

  return steps
}
