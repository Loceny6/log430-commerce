'use server';

import { prisma } from '@/lib/prisma';
import { replenishStore } from './replenishStore';

export async function acceptRequest(requestId: number) {
    const req = await prisma.replenishmentRequest.findUnique({
        where: { id: requestId },
    });

    if (!req || req.status !== 'PENDING') return;

    await replenishStore({
        storeId: req.storeId,
        items: [{ productId: req.productId, quantity: req.quantity }],
    });

    await prisma.replenishmentRequest.update({
        where: { id: requestId },
        data: { status: 'APPROVED' },
    });
}

export async function rejectRequest(requestId: number) {
    await prisma.replenishmentRequest.update({
        where: { id: requestId },
        data: { status: 'REJECTED' },
    });
}
