import { Router } from 'express'
import { getSalesReport } from '../controllers/reports.controller.ts'
import { Request, Response } from 'express'
const router = Router()

router.get('/sales', async (req: Request, res: Response) => {
    await getSalesReport(req, res)
})

export default router
