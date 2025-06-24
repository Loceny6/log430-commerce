jest.mock("@/infrastructure/prisma/prisma-client.ts");

jest.mock('next/headers', () => ({
    cookies: jest.fn(() => ({
        get: jest.fn().mockReturnValue({ value: '1' }),
    })),
}));

import { prismaClient } from "@/infrastructure/prisma/prisma-client";
import { createReplenishmentRequest } from "@/app/actions/createReplenishmentRequest";

describe("createReplenishmentRequest", () => {
    const mockProduct = { id: 1, name: "Produit A", price: 10 };
    const mockStore = { id: 1, name: "Magasin A" };

    beforeEach(() => {
        jest.resetAllMocks();
    });

    it("crée une demande valide", async () => {
        (prismaClient.product.findUnique as jest.Mock).mockResolvedValue(mockProduct);
        (prismaClient.store.findUnique as jest.Mock).mockResolvedValue(mockStore);
        (prismaClient.replenishmentRequest.create as jest.Mock).mockResolvedValue({
            id: 1,
            storeId: 1,
            productId: 1,
            quantity: 10,
            status: "PENDING",
        });

        const result = await createReplenishmentRequest(1, 10, 1);
        expect(result.quantity).toBe(10);
        expect(result.status).toBe("PENDING");
    });

    it("rejette une quantité <= 0", async () => {
        await expect(createReplenishmentRequest( 1, 0,1)).rejects.toThrow("Quantité invalide");
    });

    it("rejette si produit introuvable", async () => {
        (prismaClient.product.findUnique as jest.Mock).mockResolvedValue(null);
        await expect(createReplenishmentRequest(999, 5, 1)).rejects.toThrow("Produit introuvable");
    });

    it("rejette si magasin introuvable", async () => {
        (prismaClient.product.findUnique as jest.Mock).mockResolvedValue(mockProduct);
        (prismaClient.store.findUnique as jest.Mock).mockResolvedValue(null);
        await expect(createReplenishmentRequest(1, 5, 999)).rejects.toThrow("Magasin introuvable");
    });
});
