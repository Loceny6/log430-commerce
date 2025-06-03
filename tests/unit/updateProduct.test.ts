jest.mock("@/lib/prisma");

import { updateProduct } from "@/app/actions/updateProduct";
import { prisma } from "@/lib/prisma";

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

        (prisma.product.update as jest.Mock).mockResolvedValue(mockUpdatedProduct);

        const result = await updateProduct({
            productId: 1,
            name: "Produit Modifié",
            price: 25,
            description: "Nouveau",
        });

        expect(prisma.product.update).toHaveBeenCalledWith({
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

        (prisma.product.update as jest.Mock).mockResolvedValue(mockUpdatedProduct);

        const result = await updateProduct({
            productId: 2,
            name: "Produit Modifié",
            price: 50,
        });

        expect(prisma.product.update).toHaveBeenCalledWith({
            where: { id: 2 },
            data: {
                name: "Produit Modifié",
                price: 50,
            },
        });

        expect(result?.product?.price).toBe(50);
    });

    it("retourne une erreur si la mise à jour échoue", async () => {
        (prisma.product.update as jest.Mock).mockRejectedValue(new Error("Échec"));

        const result = await updateProduct({
            productId: 99,
            name: "Erreur",
        });

        expect(result?.success).toBe(false);
        expect(result?.error).toBe("Échec");
    });
});
