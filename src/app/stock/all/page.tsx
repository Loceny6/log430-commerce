/* eslint-disable @typescript-eslint/no-explicit-any */

import { prismaClient } from '@/infrastructure/prisma/prisma-client.ts'
import Link from 'next/link'
import {cookies} from "next/headers";

export default async function StockParProduitPage() {

    const cookiesStore = await cookies()
    const storeId = cookiesStore.get('storeId')?.value

    const logisticCenter = await prismaClient.store.findFirst({
        where: { type: 'LOGISTICS' },
        include: {
            stocks: {
                include: {
                    product: true,
                },
            },
        },
    });


    return (
        <main className="p-6 max-w-4xl mx-auto space-y-10">
            <h1 className="text-3xl font-bold mb-6">Stock des produits du centre logistique </h1>

            {/*<h2 className="text-xl font-semibold mb-2">{product.name}</h2>*/}
            <table className="min-w-full border border-gray-300 text-sm">
                <thead className="bg-gray-100">
                <tr className={"text-black"}>
                    <th className="px-4 py-2 border-b border-r text-center">Produit</th>
                    <th className="px-4 py-2 border-b border-r text-center">Quantité</th>
                    <th className="px-4 py-2 border-b border-r text-center">Prix unitaire</th>
                    <th className="px-4 py-2 border-b text-center">Action</th>
                </tr>
                </thead>
                <tbody>
                {logisticCenter?.stocks.map((stock:any) => {
                    return (
                        <tr key={stock.id}>
                            <td className="px-4 py-2 border-b border-r">{stock.product.name}</td>
                            <td className="px-4 py-2 border-b border-r">{stock.quantity ?? 0}</td>
                            <td className="px-4 py-2 border-b border-r">{stock.product.price}</td>
                            <td className=" py-2 border-b text-center">
                                <div className="flex items-center justify-between">
                                    <Link
                                        href={`/demande/stores/${storeId}/products/${stock.product.id}`}
                                        className="inline-block bg-green-600 text-white px-3 py-1 text-center rounded hover:bg-green-700 text-sm w-40 mx-5"
                                    >
                                        Faire une commande
                                    </Link>
                                    <Link
                                        href={`/src/product/${stock.product.id}/edit`}
                                        className="inline-block bg-blue-600 text-white px-3 py-1 text-center rounded hover:bg-blue-700 text-sm w-40 mx-5"
                                    >
                                        Modifier
                                    </Link>
                                </div>
                            </td>
                        </tr>
                    )
                })}
                </tbody>
            </table>
        </main>
    )
}
