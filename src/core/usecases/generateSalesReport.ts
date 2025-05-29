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

    const stockRestant = await prisma.stock.findMany({
        include: { product: true, store: true },
    })

    return { ventesParMagasin, produitsTop, stockRestant }
}
