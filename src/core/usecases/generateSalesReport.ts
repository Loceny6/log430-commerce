import { prisma } from '@/lib/prisma'

export async function generateSalesReport() {
    const ventesParMagasin = await prisma.sale.groupBy({
        by: ['storeId'],
        _sum: {
            total: true,
        },
        _count: {
            id: true,
        },
    })
    const produitsTop = await prisma.product.findMany({
        orderBy: { saleItems: { _count: 'desc' } },
        take: 5,
    })

    return { ventesParMagasin, produitsTop }
}
