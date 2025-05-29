import { generateSalesReport } from '@/core/usecases/generateSalesReport'

export default async function RapportPage() {
    const { ventesParMagasin, produitsTop, stockRestant } = await generateSalesReport()

    return (
        <main className="p-6">
            <h1 className="text-2xl font-bold mb-4">Rapport consolidé des ventes</h1>

            <section className="mb-6">
                <h2 className="text-xl font-semibold mb-2">Ventes par magasin</h2>
                <ul className="list-disc pl-6">
                    {ventesParMagasin.sort((a, b)=>(b._sum.total ?? 0) - (a._sum.total ?? 0)).map((v) => (
                        <li key={v.storeId}>
                            Magasin {v.storeId} : {v._sum.total} $ ({v._count.id} ventes)
                        </li>
                    ))}
                </ul>
            </section>

            <section className="mb-6">
                <h2 className="text-xl font-semibold mb-2">Produits les plus vendus</h2>
                <ul className="list-disc pl-6">
                    {produitsTop.map((p) => (
                        <li key={p.id}>{p.name}</li>
                    ))}
                </ul>
            </section>

            <section>
                <h2 className="text-xl font-semibold mb-2">Stock restant</h2>
                <ul className="list-disc pl-6">
                    {stockRestant.map((s) => (
                        <li key={`${s.storeId}-${s.productId}`}>
                            {s.store.name} - {s.product.name} : {s.quantity} unités
                        </li>
                    ))}
                </ul>
            </section>
        </main>
    )
}
