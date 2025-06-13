import {Request, Response, Router} from 'express'
import { updateProduct } from '../controllers/products.controller'

const router = Router()
router.put('/:productId',  async (req: Request, res: Response) => {
    await updateProduct(req, res)
})


export default router
