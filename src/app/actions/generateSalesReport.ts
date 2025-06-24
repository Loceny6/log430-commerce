import { prismaClient } from '@/infrastructure/prisma/prisma-client.ts'

export async function generateSalesReport() {
    const ventesParMagasin = await prismaClient.sale.groupBy({
        by: ['storeId'],
        _sum: { total: true },
        _count: { id: true },
    })

    const produitsTop = await prismaClient.product.findMany({
        orderBy: { saleItems: { _count: 'desc' } },
        take: 5,
    })

    const stocks = await prismaClient.stock.findMany({
        include: { product: true, store: true },
    })
    const stores = await prismaClient.store.findMany({
        where: { type: 'REGULAR' },
        orderBy: { name: 'asc' },
    })
    const products = await prismaClient.product.findMany({ orderBy: { name: 'asc' } })

    const stockMap: Record<number, Record<number, number>> = {}
    for (const stock of stocks) {
        if (!stockMap[stock.productId]) {
            stockMap[stock.productId] = {}
        }
        stockMap[stock.productId][stock.storeId] = stock.quantity
    }

    return { ventesParMagasin, produitsTop, products,stores, stockMap }
}
