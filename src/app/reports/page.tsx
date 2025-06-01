import { generateSalesReport } from '@/core/usecases/generateSalesReport'
export default async function RapportPage() {
    const { ventesParMagasin, produitsTop, products, stores, stockMap } = await generateSalesReport()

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
                <h2 className="text-2xl font-semibold mb-2">Stock restant</h2>
                {products.map((product) => (
                    <section key={product.id}>
                        <h2 className="text-lg font-semibold mb-2">{product.name}</h2>
                        <table className="w-1/3 border border-gray-300 text-sm mb-10">
                            <thead className="bg-gray-100">
                            <tr className={"text-black"}>
                                <th className="px-4 py-2 border-b border-r text-left">Magasin</th>
                                <th className="px-4 py-2 border-b text-left">Quantité</th>
                            </tr>
                            </thead>
                            <tbody>
                            {stores.map((store) => {
                                const quantity = stockMap[product.id]?.[store.id] ?? 0
                                return (
                                    <tr key={store.id}>
                                        <td className="px-4 py-2 border-b border-r">{store.name}</td>
                                        <td className="px-4 py-2 border-b">{quantity}</td>
                                    </tr>
                                )
                            })}
                            </tbody>
                        </table>
                    </section>
                ))}
            </section>
        </main>
    )
}
