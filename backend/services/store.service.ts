import { prisma } from '@/lib/prisma.ts'
export async function getStoreStockByStoreId(storeId: number, skip:number, size:number) {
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

export async function getStorePerformances(skip: number, size: number) {
    const stores = await prisma.store.findMany({
        where:{
            type :{not:"LOGISTICS"}
        },
        skip,
        take:size,
        include: {
            sales: true,
            stocks: true,
        },
    })

    const cou = stores.map((store) => {
        const totalSales = store.sales.length
        const totalRevenue = store.sales.reduce((acc, sale) => acc + sale.total, 0)
        const totalStock = store.stocks.reduce((acc, stock) => acc + stock.quantity, 0)

        return {
            storeId: store.id,
            storeName: store.name,
            totalSales,
            totalRevenue,
            totalStock,
        }
    })
}

export async function countStores() {
    return prisma.store.count({
        where: {
            type: { not: "LOGISTICS" }
        },
    })
}
