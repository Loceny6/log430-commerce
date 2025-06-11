/* eslint-disable @typescript-eslint/no-explicit-any */
import {Request, Response} from 'express'
import {getStoreStockByStoreId, getStorePerformances, countStores} from '@/lib/services/store.service'
import {successResponse, errorResponse} from '../lib/utils/api-response.utils'
import {buildPaginationMeta} from "@/lib/utils/pagination.ts";

export async function getStoreStock(req: Request, res: Response) {
    const storeId = parseInt(req.params.storeId)
    const path = req.originalUrl

    const currentPage = parseInt(req.query.page as string) || 1
    const itemsByPage = parseInt(req.query.size as string) || 10
    const skip = (currentPage - 1) * itemsByPage

    if (isNaN(storeId)) {
        return res.status(400).json(errorResponse(path, "L'identifiant du magasin est invalide.", 400))
    }

    try {
        const {totalItems, data} = await getStoreStockByStoreId(storeId, skip, itemsByPage)
        if (!data.length) {
            return res.status(404).json(errorResponse(path, 'Aucun stock trouvé pour ce magasin.', 404))
        }
        const pagination = buildPaginationMeta(currentPage, itemsByPage, totalItems)

        return res.status(200).json(successResponse(data, path, 'Stock récupéré avec succès', pagination),)
    } catch (error: any) {
        return res.status(500).json({
            status: 500,
            message: 'Erreur serveur',
            error: error.message,
        })
    }
}

export async function getStoresPerformance(req: Request, res: Response) {
    const currentPage = parseInt(req.query.page as string) || 1
    const itemsByPage = parseInt(req.query.size as string) || 10
    const skip = (currentPage - 1) * itemsByPage
    const path = req.originalUrl

    try {
        const [totalItems, performances] = await Promise.all([
            countStores(),
            getStorePerformances(skip, itemsByPage),
        ])


        const pagination = buildPaginationMeta(currentPage, itemsByPage, totalItems)
        return res.status(200).json(
            successResponse(performances, path, 'Performances récupérées', pagination),
        )
    } catch (err: any) {
        return res.status(500).json(errorResponse(path, 'Erreur serveur', 500, err.message))
    }
}
