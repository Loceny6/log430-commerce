import { consultStoreStocks } from '@/app/actions/consultStocks.ts'
import { notFound } from 'next/navigation'


export default async function StockProduitPage() {
    const { store, stocks } = await consultStoreStocks()

    if (!stocks) return notFound()

    return (
        <main className="p-6">
        <h1 className="text-2xl font-bold mb-4">Stock  {store?.name}</h1>
    <ul className="list-disc pl-6">
        {stocks.map(s => (
                <li key={s.productId}>
                    {s.product.name} – {s.quantity} unités
    </li>
))}
    </ul>
    </main>
)
}
