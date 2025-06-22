import { Request, Response } from 'express'
import { updateStore } from '@/application/store/update-store'
import { PrismaStoreRepository } from '@/infrastructure/repositories/prisma-store.repository'
import { errorResponse, successResponse } from '../utils/api-response.utils'

const repo = new PrismaStoreRepository()

export async function updateStoreController(req: Request, res: Response) {
  const storeId = parseInt(req.params.storeId)
    const path = req.originalUrl;
  if (isNaN(storeId)) return res.status(400).json(errorResponse(path, "L'id doit être un entier", 400, "ID invalid"))

  const { name, adresse, type } = req.body

  try {
    const updated = await updateStore({ storeId, name, adresse, type }, repo)
    return res.status(200).json(successResponse(updated, path, "Le magasin est mis à jour avec succès"))
  } catch (err: any) {
    return res.status(500).json(errorResponse(path, "Erreur serveur", 5000, err.message))
  }
}