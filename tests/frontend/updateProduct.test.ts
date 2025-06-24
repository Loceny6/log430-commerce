jest.mock("@/infrastructure/prisma/prisma-client");

import { updateProduct } from "@/app/actions/updateProduct";
import { prismaClient } from "@/infrastructure/prisma/prisma-client";

describe("updateProduct", () => {
    beforeEach(() => {
        jest.resetAllMocks();
    });

    it("met à jour le produit avec les bons champs", async () => {
        const mockUpdatedProduct = {
            id: 1,
            name: "Produit Modifié",
            price: 25,
            description: "Nouveau",
        };

        (prismaClient.product.update as jest.Mock).mockResolvedValue(mockUpdatedProduct);

        const result = await updateProduct({
            productId: 1,
            name: "Produit Modifié",
            price: 25,
            description: "Nouveau",
        });

        expect(prismaClient.product.update).toHaveBeenCalledWith({
            where: { id: 1 },
            data: {
                name: "Produit Modifié",
                price: 25,
                description: "Nouveau",
            },
        });

        expect(result).toEqual({
            success: true,
            product: mockUpdatedProduct,
        });
    });

    it("ne met à jour que les champs fournis", async () => {
        const mockUpdatedProduct = {
            id: 2,
            name: "Produit Modifié",
            price: 50,
            description: null,
        };

        (prismaClient.product.update as jest.Mock).mockResolvedValue(mockUpdatedProduct);

        const result = await updateProduct({
            productId: 2,
            name: "Produit Modifié",
            price: 50,
        });

        expect(prismaClient.product.update).toHaveBeenCalledWith({
            where: { id: 2 },
            data: {
                name: "Produit Modifié",
                price: 50,
            },
        });

        expect(result?.product?.price).toBe(50);
    });

    it("retourne une erreur si la mise à jour échoue", async () => {
        (prismaClient.product.update as jest.Mock).mockRejectedValue(new Error("Échec"));

        const result = await updateProduct({
            productId: 99,
            name: "Erreur",
        });

        expect(result?.success).toBe(false);
        expect(result?.error).toBe("Échec");
    });
});
