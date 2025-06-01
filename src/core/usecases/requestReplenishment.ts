'use server'
import { prisma } from '@/lib/prisma'
import {cookies} from "next/headers";

export default async function requestReplenishment(productId: number, quantity: number) {
    const cookieStore = await  cookies()
    const storeIdRaw = cookieStore.get('storeId')?.value
    const storeId = parseInt(storeIdRaw!)
    return  prisma.replenishmentRequest.create({
        data: {
            productId,
            storeId,
            quantity,
        },
    })
}