import type { AxiosError } from 'axios'

import type { ApiResponse, ValidationError } from '@/types'

export class ApiError extends Error {
  readonly statusCode?: number
  readonly errors?: ValidationError[]

  constructor(
    message: string,
    options?: {
      statusCode?: number
      errors?: ValidationError[]
      cause?: unknown
    },
  ) {
    super(message, { cause: options?.cause })
    this.name = 'ApiError'
    this.statusCode = options?.statusCode
    this.errors = options?.errors
  }
}

export function isApiError(error: unknown): error is ApiError {
  return error instanceof ApiError
}

export function normalizeApiError(error: unknown): ApiError {
  if (isApiError(error)) {
    return error
  }

  const axiosError = error as AxiosError<ApiResponse>

  if (axiosError.response?.data) {
    const { message, errors } = axiosError.response.data

    return new ApiError(message || 'Request failed', {
      statusCode: axiosError.response.status,
      errors,
      cause: error,
    })
  }

  if (axiosError.request) {
    return new ApiError('Please check your internet connection.', {
      cause: error,
    })
  }

  return new ApiError(
    axiosError.message || 'An unexpected error occurred',
    { cause: error },
  )
}
