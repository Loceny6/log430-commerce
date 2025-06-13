import { prisma } from '@/lib/prisma.ts';
import ReplenishmentRequestsTable from '@/components/ReplenishmentRequestsTable.tsx';

export default async function ReplenishmentRequestsPage() {
    const requests = await prisma.replenishmentRequest.findMany({
        where: { status: 'PENDING' },
        include: {
            product: true,
            store: true,
        },
    });

    const logisticStore = await prisma.store.findFirst({
        where: { type: 'LOGISTICS' },
    });

    const logisticStockMap = await prisma.stock.findMany({
        where: { storeId: logisticStore?.id },
    });

    // const stockMap = await prisma.stock.findMany({
    //     where: { storeId: logisticStore?.id },
    // });

    const storeStockMap = await prisma.stock.findMany();

    const requestsWithStock = requests.map((r) => {
        const availableInLogistics =
            logisticStockMap.find((s) => s.productId === r.productId)?.quantity || 0;

        const currentInStore =
            storeStockMap.find((s) => s.productId === r.productId && s.storeId === r.storeId)?.quantity || 0;

        return {
            ...r,
            availableQuantity: availableInLogistics,
            currentQuantityInStore: currentInStore,
        };
    });

    return (
        <div className="p-6">
            <h1 className="text-2xl font-bold mb-4">Demandes de réapprovisionnement</h1>
            <ReplenishmentRequestsTable requests={requestsWithStock} />
        </div>
    );
}
