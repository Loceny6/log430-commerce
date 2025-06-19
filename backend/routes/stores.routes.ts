// src/routes/stores.routes.ts
import {Request, Response, Router} from 'express'
import { getStoreStock, getStoresPerformance } from '../controllers/stores.controller.ts'
import { safeQueryParam } from '../utils/safeQueryParam.ts';
import { cache } from '../middlewares/cache.middlware.ts';

const router = Router()

router.get('/:storeId/stock', cache((req) => {
    const storeId = safeQueryParam(req.query.storeId);
    return `stores:stock:${storeId}`;
  }, 120),
  async (req: Request, res: Response) => {
    await getStoreStock(req, res)
})
router.get('/performance', async (req: Request, res: Response) => {
    await getStoresPerformance(req, res)
})
export default router
