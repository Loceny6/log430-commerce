import { Router, Request, Response } from "express";
import { getSalesReport } from "../controllers/reports.controller.ts";
import { cache } from "../middlewares/cache.middlware.ts";
import { safeQueryParam } from "../utils/safeQueryParam.ts";
const router = Router();

router.get(
  "/sales",
  cache((req) => {
    const start = safeQueryParam(req.query.start);
    const end = safeQueryParam(req.query.end);
    return `report:sales:${start}:${end}`;
  }, 120),

  async (req: Request, res: Response) => {
    await getSalesReport(req, res);
  }
);

export default router;
