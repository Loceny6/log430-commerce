import { prismaClient } from '@/infrastructure/prisma/prisma-client.ts'
import CommandeClient from './ProductCommand'
import {notFound} from "next/navigation";

type Props = {
    params: {
        storeId: string
        productId: string
    }
}

export default async function CommandePage({ params }: Props) {
    console.log(params)
    const storeId = parseInt(params.storeId)
    const productId = parseInt(params.productId)
    if (isNaN(storeId) || isNaN(productId)) return notFound()

    const store = await prismaClient.store.findUnique({ where: { id: storeId } })
    const product = await prismaClient.product.findUnique({ where: { id: productId } })

    if (!store || !product) return notFound()

    return (
        <CommandeClient store={store} product={product} />
    )
}
