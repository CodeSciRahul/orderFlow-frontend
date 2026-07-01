export interface ApiMeta {
  page?: number
  limit?: number
  total?: number
  totalPages?: number
  [key: string]: unknown
}

export interface ValidationError {
  field: string
  message: string
}

export interface ApiResponse<T = unknown> {
  success: boolean
  message: string
  data?: T
  meta?: ApiMeta
  errors?: ValidationError[]
}
