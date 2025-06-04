import { prisma } from '@/lib/prisma'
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

    const store = await prisma.store.findUnique({ where: { id: storeId } })
    const product = await prisma.product.findUnique({ where: { id: productId } })

    if (!store || !product) return notFound()

    return (
        <CommandeClient store={store} product={product} />
    )
}
