import {consultProductStock} from '@/core/usecases/consultStocks'
import {notFound} from 'next/navigation'

type Props = {
    params: { productId: string }
}

export default async function StockProduitPage({params}: Props) {
    const productId = parseInt(params.productId)
    const {product, stocks, storeId} = await consultProductStock(productId)
    if (!product) return notFound()

    return (
        <main className="p-6">
            <h1 className="text-2xl font-bold mb-4">Stock du produit: {product.name}</h1>
            <ul className="list-disc pl-6">
                {stocks.length > 0 ? stocks.map(s => (
                    <li key={s.storeId}>
                        Magasin {storeId} – {s.quantity} unités
                    </li>
                )) : <p>
                    Magasin {storeId} – 0 unité
                </p>}
            </ul>
        </main>
    )
}
