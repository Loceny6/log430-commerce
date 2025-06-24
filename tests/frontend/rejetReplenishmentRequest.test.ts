jest.mock("@/infrastructure/prisma/prisma-client");
import { rejectRequest } from "@/app/actions/handleRequest";
import { prismaClient } from "@/infrastructure/prisma/prisma-client";

describe("rejectRequest", () => {
    it("met le statut de la demande à REJECTED", async () => {
        await rejectRequest(1);

        expect(prismaClient.replenishmentRequest.update).toHaveBeenCalledWith({
            where: { id: 1 },
            data: { status: "REJECTED" },
        });
    });
});
