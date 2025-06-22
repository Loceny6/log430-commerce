import express from "express";
import { updateStoreController } from "../controllers/store.controller";

const router = express.Router();
router.put("/stores/:storeId", async (req, res) => {
  await updateStoreController(req, res);
});

export default router;
