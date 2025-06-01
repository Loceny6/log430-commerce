import { getAllProductStocks } from '@/core/usecases/consultStocks'
import Link from 'next/link'
import {cookies} from "next/headers";

export default async function AllProductStocksPage() {
    const stocks = await getAllProductStocks()
    const cookiesStore = await cookies()
    const storeId = cookiesStore.get('storeId')?.value
    return (
        <main className="p-6">
            <h1 className="text-2xl font-bold mb-4">Stocks de tous les produits</h1>
            <ul className="list-disc pl-6">
                {stocks.map((s, index) => (
                    <li key={index}>
                        Produit: <strong>{s.product.name}</strong> — Magasin: <strong>{s.store.name}</strong> → <strong>{s.quantity}</strong> unités
                    </li>
                ))}
            </ul>
            <Link className={"bg-blue-500 text-white px-4 py-2 rounded"} href={`/demande/store/${storeId}`}>
                Faire une demande stock
            </Link>
        </main>
    )
}