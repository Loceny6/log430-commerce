import { prisma } from '@/lib/prisma'
import Link from 'next/link'
import {cookies} from "next/headers";

export default async function StockParProduitPage() {
    const products = await prisma.product.findMany({ orderBy: { name: 'asc' } })
    // const stores = await prisma.store.findMany({
    //     where: { type: 'REGULAR' },
    //     orderBy: { name: 'asc' },
    // })
    const cookiesStore = await cookies()
    const storeId = cookiesStore.get('storeId')?.value

    const logisticCenter = await prisma.store.findFirst({
        where: { type: 'LOGISTICS' },
        include: {
            stocks: {
                include: {
                    product: true,
                },
            },
        },
    });
    const stockEntries = await prisma.stock.findMany()

    const stockMap: Record<number, Record<number, number>> = {}
    for (const stock of stockEntries) {
        if (!stockMap[stock.productId]) {
            stockMap[stock.productId] = {}
        }
        stockMap[stock.productId][stock.storeId] = stock.quantity
    }

    return (
        <main className="p-6 max-w-4xl mx-auto space-y-10">
            <h1 className="text-3xl font-bold mb-6">Stock des produits du centre logistique </h1>

            {/*<h2 className="text-xl font-semibold mb-2">{product.name}</h2>*/}
            <table className="min-w-full border border-gray-300 text-sm">
                <thead className="bg-gray-100">
                <tr className={"text-black"}>
                    <th className="px-4 py-2 border-b border-r text-left">Produit</th>
                    <th className="px-4 py-2 border-b border-r text-left">Quantité</th>
                    <th className="px-4 py-2 border-b text-left">Action</th>
                </tr>
                </thead>
                <tbody>
                {logisticCenter?.stocks.map((stock) => {
                    return (
                        <tr key={stock.id}>
                            <td className="px-4 py-2 border-b border-r">{stock.product.name}</td>
                            <td className="px-4 py-2 border-b border-r">{stock.quantity ?? 0}</td>
                            <td className=" py-2 border-b text-center">
                                <Link
                                    href={`/demande/store/${storeId}/produit/${stock.product.id}`}
                                    className="inline-block bg-blue-600 text-white px-3 py-1 text-center rounded hover:bg-blue-700 text-sm w-40 mx-5"
                                >
                                    Faire une commande
                                </Link>
                            </td>
                        </tr>
                    )
                })}
                </tbody>
            </table>
        </main>
    )
}
