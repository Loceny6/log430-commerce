
jest.mock("@/infrastructure/prisma/prisma-client");
jest.mock("@/app/actions/replenishStore");

import { acceptRequest } from "@/app/actions/handleRequest";
import { prismaClient } from "@/infrastructure/prisma/prisma-client";
import * as stockModule from "@/app/actions/replenishStore";

describe("acceptRequest", () => {
    const mockRequest = {
        id: 1,
        storeId: 1,
        productId: 1,
        quantity: 5,
        status: "PENDING",
    };

    beforeEach(() => {
        jest.resetAllMocks();
    });

    it("accepte une demande et déclenche replenishStore", async () => {
        (prismaClient.replenishmentRequest.findUnique as jest.Mock).mockResolvedValue(mockRequest);
        (stockModule.replenishStore as jest.Mock).mockResolvedValue({ success: true });
        (prismaClient.replenishmentRequest.update as jest.Mock).mockResolvedValue({ ...mockRequest, status: "APPROVED" });

        await acceptRequest(mockRequest.id);

        expect(stockModule.replenishStore).toHaveBeenCalledWith({
            storeId: 1,
            items: [{ productId: 1, quantity: 5 }],
        });

        expect(prismaClient.replenishmentRequest.update).toHaveBeenCalledWith({
            where: { id: 1 },
            data: { status: "APPROVED" },
        });
    });

    it("n'accepte pas une demande non PENDING", async () => {
        (prismaClient.replenishmentRequest.findUnique as jest.Mock).mockResolvedValue({ ...mockRequest, status: "REJECTED" });

        await acceptRequest(mockRequest.id);

        expect(stockModule.replenishStore).not.toHaveBeenCalled();
        expect(prismaClient.replenishmentRequest.update).not.toHaveBeenCalled();
    });

    it("ne fait rien si la demande est introuvable", async () => {
        (prismaClient.replenishmentRequest.findUnique as jest.Mock).mockResolvedValue(null);

        await acceptRequest(999);

        expect(stockModule.replenishStore).not.toHaveBeenCalled();
        expect(prismaClient.replenishmentRequest.update).not.toHaveBeenCalled();
    });
});
