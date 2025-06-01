import { consultStoreStocks } from '@/core/usecases/consultStocks'
import { notFound } from 'next/navigation'

type Props = {
    params: { storeId: string }
}

export default async function StockProduitPage({ params }: Props) {
    const storeId = parseInt(params.storeId)
    const { store, stocks } = await consultStoreStocks(storeId)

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
