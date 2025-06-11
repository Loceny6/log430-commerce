import { prisma } from '@/lib/prisma'
export async function getStoreStock(storeId: number) {
    return prisma.stock.findMany({
        where: {storeId},
        include: {
            product: {
                select: {
                    id: true,
                    name: true,
                    price: true,
                    category: true,
                },
            },
        },
    });
}
