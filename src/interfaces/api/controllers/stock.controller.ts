/* eslint-disable @typescript-eslint/no-explicit-any */
import {Request, Response} from 'express'
import {successResponse, errorResponse} from '../utils/api-response.utils'
import {buildPaginationMeta} from "../utils/pagination";
import {PrismaStoreRepository} from "@/infrastructure/repositories/prisma-store.repository";

const repo = new PrismaStoreRepository()

export async function getStoreStocksController(req: Request, res: Response) {
    const storeId = parseInt(req.params.storeId)
    const path = req.originalUrl

    const currentPage = parseInt(req.query.page as string) || 1
    const itemsByPage = parseInt(req.query.size as string) || 10
    const skip = (currentPage - 1) * itemsByPage

    if (isNaN(storeId)) {
        return res.status(400).json(errorResponse(path, "L'identifiant du magasin est invalide.", 400))
    }
    try {
        const data = await repo.findStoreStocksByStoreId(storeId, skip, itemsByPage)
        if (!data.length) {
            return res.status(404).json(errorResponse(path, 'Aucun stock trouvé pour ce magasin.', 404))
        }
        const totalItems = await repo.countByStoreId(storeId)
        const pagination = buildPaginationMeta(currentPage, itemsByPage, totalItems)

        return res.status(200).json(successResponse(data, path, 'Stock récupéré avec succès', pagination),)
    } catch (error: any) {
        return res.status(500).json(errorResponse(path, 'Erreur serveur', 500, error.message))
    }
}
