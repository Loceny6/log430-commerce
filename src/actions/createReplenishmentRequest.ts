'use server'
import { prisma } from '@/lib/prisma.ts'
import {cookies} from "next/headers";

export async function createReplenishmentRequest(productId: number, quantity: number, storeID?:number) {
    const cookieStore = await  cookies()
    const storeIdRaw = cookieStore?.get!('storeId')?.value
    const storeId = storeID || parseInt(storeIdRaw!)

    if (quantity <= 0) throw new Error("Quantité invalide");

    const product = await prisma.product.findUnique({ where: { id: productId } });
    if (!product) throw new Error("Produit introuvable");

    const store = await prisma.store.findUnique({ where: { id: storeId } });
    if (!store) throw new Error("Magasin introuvable");

    return  prisma.replenishmentRequest.create({
        data: {
            productId,
            storeId,
            quantity,
        },
    })
}