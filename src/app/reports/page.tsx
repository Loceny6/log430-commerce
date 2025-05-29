import { generateSalesReport } from '@/core/usecases/generateSalesReport'

export default async function RapportPage() {
    const { ventesParMagasin, produitsTop } = await generateSalesReport()

    return (
        <main className="p-6">
            <h1 className="text-xl font-bold">Rapport des ventes</h1>
            <h2 className="mt-4 font-semibold">Ventes par magasin</h2>
            <ul>
                {ventesParMagasin.map(v => (
                    <li key={v.storeId}>
                        Magasin {v.storeId}: {v._sum.total} $ ({v._count.id} ventes)
                    </li>
                ))}
            </ul>

            <h2 className="mt-4 font-semibold">Produits les plus vendus</h2>
            <ul>
                {produitsTop.map(p => (
                    <li key={p.id}>{p.name}</li>
                ))}
            </ul>
        </main>
    )
}
