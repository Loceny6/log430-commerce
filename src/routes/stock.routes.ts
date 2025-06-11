// src/routes/stock.routes.ts
import {Request, Response, Router} from 'express'
import { getStoreStock } from '../controllers/stock.controller'

const router = Router()

router.get('/:storeId/stock', async (req: Request, res: Response) => {
    await getStoreStock(req, res)
})
export default router
