'use server';

import { prismaClient } from '@/infrastructure/prisma/prisma-client';
import { replenishStore } from './replenishStore';

export async function acceptRequest(requestId: number) {
    const req = await prismaClient.replenishmentRequest.findUnique({
        where: { id: requestId },
    });

    if (!req || req.status !== 'PENDING') return;

    await replenishStore({
        storeId: req.storeId,
        items: [{ productId: req.productId, quantity: req.quantity }],
    });

    await prismaClient.replenishmentRequest.update({
        where: { id: requestId },
        data: { status: 'APPROVED' },
    });
}

export async function rejectRequest(requestId: number) {
    await prismaClient.replenishmentRequest.update({
        where: { id: requestId },
        data: { status: 'REJECTED' },
    });
}
