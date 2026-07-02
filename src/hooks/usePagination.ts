import { useEffect, useMemo, useState } from 'react'

interface UsePaginationOptions {
  totalItems: number
  initialPage?: number
  initialPageSize?: number
}

export function usePagination({
  totalItems,
  initialPage = 1,
  initialPageSize = 9,
}: UsePaginationOptions) {
  const [page, setPage] = useState(initialPage)
  const [pageSize, setPageSize] = useState(initialPageSize)

  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize))
  const currentPage = Math.min(page, totalPages)

  useEffect(() => {
    if (page > totalPages) {
      setPage(totalPages)
    }
  }, [page, totalPages])

  const sliceRange = useMemo(() => {
    const start = (currentPage - 1) * pageSize
    return { start, end: start + pageSize }
  }, [currentPage, pageSize])

  const goToPage = (nextPage: number) => {
    setPage(Math.min(Math.max(1, nextPage), totalPages))
  }

  const resetPage = () => setPage(1)

  return {
    page: currentPage,
    pageSize,
    totalPages,
    sliceRange,
    setPage: goToPage,
    setPageSize: (size: number) => {
      setPageSize(size)
      setPage(1)
    },
    resetPage,
    hasPrevious: currentPage > 1,
    hasNext: currentPage < totalPages,
  }
}

export function getPageNumbers(
  current: number,
  total: number,
): Array<number | 'ellipsis'> {
  if (total <= 7) {
    return Array.from({ length: total }, (_, index) => index + 1)
  }

  if (current <= 4) {
    return [1, 2, 3, 4, 5, 'ellipsis', total]
  }

  if (current >= total - 3) {
    return [1, 'ellipsis', total - 4, total - 3, total - 2, total - 1, total]
  }

  return [1, 'ellipsis', current - 1, current, current + 1, 'ellipsis', total]
}
