// src/routes/stores.routes.ts
import {Request, Response, Router} from 'express'
import { getStoreStock, getStoresPerformance } from '../controllers/stores.controller.ts'

const router = Router()

router.get('/:storeId/stock', async (req: Request, res: Response) => {
    await getStoreStock(req, res)
})
router.get('/performance', async (req: Request, res: Response) => {
    await getStoresPerformance(req, res)
})
export default router
