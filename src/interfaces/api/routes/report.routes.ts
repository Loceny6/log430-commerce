import { Router } from "express";
import { generateSalesReportController } from "../controllers/report.controller";

const router = Router();
router.get('/report/sales', async (req, res) => {
  await generateSalesReportController(req, res)
})

export default router