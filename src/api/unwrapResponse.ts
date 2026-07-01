import { ApiError } from './apiError'
import type { ApiResponse } from '@/types'

export function unwrapResponse<T>(response: ApiResponse<T>): T {
  if (!response.success) {
    throw new ApiError(response.message, { errors: response.errors })
  }

  if (response.data === undefined) {
    throw new ApiError(response.message || 'No data in response')
  }

  return response.data
}
