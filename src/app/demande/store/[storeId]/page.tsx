'use client'

import React, { useState, use } from 'react'
import requestReplenishment from '@/core/usecases/requestReplenishment'

export default function DemandeForm({params}: { params: Promise<{ storeId: string }>}) {

    const [productId, setProductId] = useState<number>(0)
    const [quantity, setQuantity] = useState<number>(1)
    const [success, setSuccess] = useState(false)

    const { storeId } = use(params);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        try {
            await requestReplenishment(productId, quantity)
            setSuccess(true)
        } catch (err) {
            console.error('Erreur lors de la demande :', err)
        }
    }

    return (
        <form onSubmit={handleSubmit} className="flex flex-col  flex-col space-y-4 items-center">
            <h1 className="text-2xl font-bold my-4">Commande pour <span className={"text-blue-600"}>magasin #{storeId}</span></h1>
            <div className={"w-72"}>
                <label className="block mb-1">ID du produit</label>
                <input
                    type="number"
                    value={productId}
                    onChange={(e) => setProductId(Number(e.target.value))}
                    className="w-full border rounded px-2 py-1"
                    required
                />
            </div>
            <div className={"w-72"}>
                <label className="block mb-1">Quantité</label>
                <input
                    type="number"
                    value={quantity}
                    min="1"
                    onChange={(e) => setQuantity(Number(e.target.value))}
                    className="w-full border rounded px-2 py-1"
                    required
                />
            </div>
            <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded cursor-pointer w-72 mt-10">
                Soumettre la demande
            </button>

            {success && <p className="text-green-600">Demande soumise avec succès !</p>}
        </form>
    )
}
