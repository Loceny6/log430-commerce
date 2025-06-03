import { rejectRequest } from "@/app/actions/handleRequest";
import { prisma } from "@/lib/prisma";
jest.mock("@/lib/prisma");

describe("rejectRequest", () => {
    it("met le statut de la demande à REJECTED", async () => {
        await rejectRequest(1);

        expect(prisma.replenishmentRequest.update).toHaveBeenCalledWith({
            where: { id: 1 },
            data: { status: "REJECTED" },
        });
    });
});
