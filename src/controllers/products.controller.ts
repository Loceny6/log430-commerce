/* eslint-disable @typescript-eslint/no-explicit-any */
import { Request, Response } from 'express'
import { updateProductById } from '@/lib/services/products.service'
import { successResponse, errorResponse } from '@/lib/utils/api-response.utils'

export async function updateProduct(req: Request, res: Response) {
    const path = req.originalUrl
    const productId = parseInt(req.params.productId)
    const { name, price, description } = req.body

    if (isNaN(productId)) {
        return res.status(400).json(errorResponse(path, "L'ID du produit est invalide.", 400))
    }
    if (!name && !price && !description) {
        return res.status(400).json(errorResponse(path, 'Aucune donnée à mettre à jour.', 400))
    }
    try {
        const updated = await updateProductById(productId, { name, price, description })
        return res.status(200).json(successResponse(updated, path, 'Produit mis à jour avec succès'))
    } catch (error: any) {
        return res.status(500).json(errorResponse(path, 'Erreur serveur', 500, error.message))
    }
}
