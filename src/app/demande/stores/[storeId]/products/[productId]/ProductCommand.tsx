'use client'
import { useState } from 'react'
import {createReplenishmentRequest} from "@/app/actions/createReplenishmentRequest"
import { useRouter } from 'next/navigation'

type Props = {
    store: { id: number, name: string }
    product: { id: number, name: string }
}

export default function CommandeClient({ store, product }: Props) {
    const [quantity, setQuantity] = useState<number>(1)
    const [success, setSuccess] = useState(false)
    const router = useRouter()
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        try {
            await createReplenishmentRequest(product.id, quantity)
            setSuccess(true)
            setTimeout(() => {
                router.push('/')
            }, 500)
        } catch (err) {
            console.error('Erreur lors de la demande :', err)
        }
    }

    return (
        <main className="p-6 max-w-lg mx-auto">
            <h1 className="text-2xl font-bold mb-6">
                Commande de <span className="text-green-600">{product.name}</span> pour <span className="text-blue-600">{store.name}</span>
            </h1>

            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label htmlFor="quantity" className="block font-medium mb-1">Quantité</label>
                    <input
                        id="quantity"
                        name="quantity"
                        type="number"
                        min="1"
                        value={quantity}
                        onChange={(e) => setQuantity(parseInt(e.target.value))}
                        required
                        className="w-full border rounded px-3 py-2"
                    />
                </div>

                <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
                    Soumettre la commande
                </button>

                {success && <p className="text-green-600 font-medium">Commande soumise avec succès !</p>}
            </form>
        </main>
    )
}
