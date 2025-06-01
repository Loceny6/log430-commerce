import Link from 'next/link'
import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import {logoutUser} from "@/core/services/loginUser";

export default async function HomePage() {
    const cookieStore = await cookies()
    const storeId =  cookieStore.get('storeId')?.value
    const userEmail =  cookieStore.get('userEmail')?.value

    if (!storeId) redirect('/login')

    return (
        <main className="p-6 space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold">Tableau de bord</h1>
                <button onClick={logoutUser} className="text-sm bg-gray-300 hover:bg-gray-400 text-black px-3 py-1 rounded">Se
                    déconnecter
                </button>
            </div>

            <p className="text-gray-700">Bienvenue {userEmail ?? 'Utilisateur'} (Magasin #{storeId})</p>

            <div className="grid grid-col-2 space-y-2">
                <Link href="/reports" className="block bg-indigo-500 text-white px-4 py-2 rounded hover:bg-indigo-600">📊 Générer un rapport de ventes (UC1)</Link>
                <Link href="/stock/all" className="block bg-purple-500 text-white px-4 py-2 rounded hover:bg-purple-600">📦 Voir tous les stocks</Link>
                <Link href="/produits" className="block bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">📦 Voir les produits</Link>
                <Link href="/magasins" className="block bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600">🏬 Voir les magasins</Link>
                <Link href="/stock/demande" className="block bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600">📥 Demander un réapprovisionnement (UC2)</Link>
            </div>
        </main>
    )
}
