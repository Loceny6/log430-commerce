export interface ApiResponseType<T> {
    status: number
    message: string
    data?: T
    error?: string
    timestamp: string
    path: string
    pagination?: Pagination
}

export interface Pagination {
    totalRecord: number
    totalPages: number
    pageSize: number
    currentPage: number
    nextPage: number
    previousPage: number
}
