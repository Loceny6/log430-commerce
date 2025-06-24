'use server';

import {prismaClient} from '@/infrastructure/prisma/prisma-client';

type UpdateProductInput = {
    productId: number;
    name?: string;
    price?: number;
    description?: string;
};

export async function updateProduct({productId, name, price, description}: UpdateProductInput) {
    try {
        const updatedProduct = await prismaClient.product.update({
            where: {id: productId},
            data: {
                ...(name && {name}),
                ...(price && {price}),
                ...(description && {description}),
            },
        });

        return {
            success: true,
            product: updatedProduct,
        };
    } catch (error: unknown) {
        if (error instanceof Error) {
            console.error('Erreur lors de la mise à jour du produit:', error);
            return {
                success: false,
                error: error.message,
            };
        } else {
            console.error('Erreur lors de la mise à jour du produit:', error);
        }

    }
}
