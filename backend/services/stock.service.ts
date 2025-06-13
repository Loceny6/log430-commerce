import { prisma } from '@/lib/prisma.ts'
export async function getStockByStoreId(storeId: number, skip:number, size:number) {
    const [totalItems, data] = await Promise.all([
        prisma.stock.count({ where: { storeId } }),
        prisma.stock.findMany({
            where: { storeId },
            skip,
            take: size,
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
        }),
    ])

    return {totalItems, data}
}
