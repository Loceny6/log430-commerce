
jest.mock("@/lib/prisma");
jest.mock("@/actions/replenishStore");

import { acceptRequest } from "@/actions/handleRequest";
import { prisma } from "@/lib/prisma";
import * as stockModule from "@/actions/replenishStore";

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
        (prisma.replenishmentRequest.findUnique as jest.Mock).mockResolvedValue(mockRequest);
        (stockModule.replenishStore as jest.Mock).mockResolvedValue({ success: true });
        (prisma.replenishmentRequest.update as jest.Mock).mockResolvedValue({ ...mockRequest, status: "APPROVED" });

        await acceptRequest(mockRequest.id);

        expect(stockModule.replenishStore).toHaveBeenCalledWith({
            storeId: 1,
            items: [{ productId: 1, quantity: 5 }],
        });

        expect(prisma.replenishmentRequest.update).toHaveBeenCalledWith({
            where: { id: 1 },
            data: { status: "APPROVED" },
        });
    });

    it("n'accepte pas une demande non PENDING", async () => {
        (prisma.replenishmentRequest.findUnique as jest.Mock).mockResolvedValue({ ...mockRequest, status: "REJECTED" });

        await acceptRequest(mockRequest.id);

        expect(stockModule.replenishStore).not.toHaveBeenCalled();
        expect(prisma.replenishmentRequest.update).not.toHaveBeenCalled();
    });

    it("ne fait rien si la demande est introuvable", async () => {
        (prisma.replenishmentRequest.findUnique as jest.Mock).mockResolvedValue(null);

        await acceptRequest(999);

        expect(stockModule.replenishStore).not.toHaveBeenCalled();
        expect(prisma.replenishmentRequest.update).not.toHaveBeenCalled();
    });
});
