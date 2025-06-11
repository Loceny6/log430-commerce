import { prisma } from '@/lib/prisma'

export async function updateProductById(
    productId: number,
    data: { name?: string; price?: number; description?: string }
) {
    return prisma.product.update({
        where: {id: productId},
        data,
    });
}
