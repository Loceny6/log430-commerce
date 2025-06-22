import { Router } from "express";
import { updateProductController } from "../controllers/products.controller";

const router = Router();
router.put("/:productId", async (req, res) => {
  await updateProductController(req, res);
});

export default router;
