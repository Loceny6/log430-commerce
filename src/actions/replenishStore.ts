'use server';

import { prisma } from '@/lib/prisma.ts';

type ReplenishInput = {
    storeId: number;
    items: {
        productId: number;
        quantity: number;
    }[];
};

const LOGISTIC_STORE_NAME = 'Centre Logistique';

export async function replenishStore({ storeId, items }: ReplenishInput) {
    const logisticStore = await prisma.store.findFirst({
        where: { name: LOGISTIC_STORE_NAME },
    });

    if (!logisticStore) {
        throw new Error('Centre logistique introuvable');
    }

    return prisma.$transaction(async (tx) => {
        for (const {productId, quantity} of items) {
            if (quantity <= 0) continue;

            const logisticStock = await tx.stock.findUnique({
                where: {
                    storeId_productId: {
                        storeId: logisticStore.id,
                        productId,
                    },
                },
            });

            if (!logisticStock || logisticStock.quantity < quantity) {
                throw new Error(`Stock insuffisant pour le produit ${productId}`);
            }

            await tx.stock.update({
                where: {
                    storeId_productId: {
                        storeId: logisticStore.id,
                        productId,
                    },
                },
                data: {
                    quantity: {decrement: quantity},
                },
            });

            await tx.stock.upsert({
                where: {
                    storeId_productId: {
                        storeId,
                        productId,
                    },
                },
                update: {
                    quantity: {increment: quantity},
                },
                create: {
                    storeId,
                    productId,
                    quantity,
                },
            });
        }

        return {success: true};
    });
}
