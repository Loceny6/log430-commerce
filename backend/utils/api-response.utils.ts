import { ApiResponseType, Pagination } from '../types/api-response.type'

export function successResponse<T>(
    data: T,
    path: string,
    message = 'Succès',
    pagination?: Pagination,
    status = 200,
): ApiResponseType<T> {
    return {
        status,
        message,
        data,
        timestamp: new Date().toISOString(),
        path,
        ...(pagination && { pagination }),
    }
}
export function errorResponse(
    path: string,
    message: string,
    status = 400,
    error?: string
): ApiResponseType<null> {
    return {
        status,
        message,
        error,
        timestamp: new Date().toISOString(),
        path,
    }
}
