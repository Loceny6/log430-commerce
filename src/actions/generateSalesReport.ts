import { prisma } from '@/lib/prisma'

export async function generateSalesReport() {
    const ventesParMagasin = await prisma.sale.groupBy({
        by: ['storeId'],
        _sum: { total: true },
        _count: { id: true },
    })

    const produitsTop = await prisma.product.findMany({
        orderBy: { saleItems: { _count: 'desc' } },
        take: 5,
    })

    const stocks = await prisma.stock.findMany({
        include: { product: true, store: true },
    })
    const stores = await prisma.store.findMany({
        where: { type: 'REGULAR' },
        orderBy: { name: 'asc' },
    })
    const products = await prisma.product.findMany({ orderBy: { name: 'asc' } })

    const stockMap: Record<number, Record<number, number>> = {}
    for (const stock of stocks) {
        if (!stockMap[stock.productId]) {
            stockMap[stock.productId] = {}
        }
        stockMap[stock.productId][stock.storeId] = stock.quantity
    }

    return { ventesParMagasin, produitsTop, products,stores, stockMap }
}
