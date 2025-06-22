import { Request, Response } from "express";
import { updateProduct } from "@/application/product/update-product";
import { PrismaProductRepository } from "@/infrastructure/repositories/prisma-product.repository";
import {
  successResponse,
  errorResponse,
} from "../utils/api-response.utils";

const repo = new PrismaProductRepository();

export async function updateProductController(req: Request, res: Response) {
  const path = req.originalUrl;
  const productId = parseInt(req.params.productId);
  const { name, price, description, category } = req.body;

  if (isNaN(productId)) {
    return res.status(400).json(errorResponse(path, "L'ID du produit est invalide.", 400));
  }

  if (!name && !price && !description && !category) {
    return res.status(400).json(errorResponse(path, "Aucune donnée à mettre à jour.", 400));
  }

  try {
    const updated = await updateProduct({
      productId,
      name,
      price,
      description,
      category,
    }, repo);

    return res.status(200).json(successResponse(updated, path, "Produit mis à jour avec succès"));
  } catch (error: any) {
    return res.status(500).json(errorResponse(path, "Erreur serveur", 500, error.message));
  }
}
