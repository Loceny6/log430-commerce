import { ApiResponseType, Pagination } from '@/types/api-response.type'

export function successResponse<T>(
    data: T,
    path: string,
    message = 'Succès',
    status = 200,
    pagination?: Pagination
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
