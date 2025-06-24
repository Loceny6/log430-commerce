'use client';

import { useState } from 'react';
import { updateProduct } from '@/app/actions/updateProduct.ts';
import { useRouter } from 'next/navigation';

type Props = {
    initialProduct: {
        id: number;
        name: string;
        price: number;
        description: string | null;
    };
};

export default function ProductEditForm({ initialProduct }: Props) {
    const router = useRouter();

    const [name, setName] = useState(initialProduct.name);
    const [price, setPrice] = useState(initialProduct.price);
    const [description, setDescription] = useState(initialProduct.description || '');
    const [success, setSuccess] = useState(false);
    const [editing, setEditing] = useState(false);

    const handleReset = () => {
        setEditing(false);
        router.back();
    };

    const handleSubmit = async () => {
        const result = await updateProduct({
            productId: initialProduct.id,
            name,
            price,
            description,
        });

        if (result?.success) {
            setSuccess(true);
            setEditing(false);
            setTimeout(() => setSuccess(false), 3000);
            handleReset()
        } else {
            alert('Erreur : ' + result?.error);
        }
    };

    return (
        <div className="max-w-md mx-auto mt-8 p-4 border rounded-xl shadow  space-y-4">
            <h2 className="text-xl font-bold text-center">Modification du produit</h2>

            <div>
                <label className="block font-medium">Nom</label>
                <input
                    className="w-full border px-3 py-2 rounded"
                    value={name}
                    onChange={(e) => { setName(e.target.value); setEditing(true); }}
                />
            </div>

            <div>
                <label className="block font-medium">Prix</label>
                <input
                    type="number"
                    step="0.01"
                    className="w-full border px-3 py-2 rounded"
                    value={price}
                    onChange={(e) => { setPrice(parseFloat(e.target.value)); setEditing(true); }}
                />
            </div>

            <div>
                <label className="block font-medium">Description</label>
                <textarea
                    className="w-full border px-3 py-2 rounded"
                    value={description}
                    onChange={(e) => { setDescription(e.target.value); setEditing(true); }}
                />
            </div>

            <div className="flex gap-5 justify-between">
                <button
                    onClick={handleReset}
                    className="px-4 py-2 flex-1 bg-gray-300 rounded hover:bg-gray-400"
                >
                    Retour
                </button>
                <button
                    onClick={handleSubmit}
                    disabled={!editing}
                    className={`px-4 py-2 flex-1 rounded text-white ${editing ? 'bg-blue-600 hover:bg-blue-700' : 'bg-gray-400 cursor-not-allowed'}`}
                >
                    Valider
                </button>
            </div>

            {success && (
                <p className="text-green-600 text-center mt-2">Produit mis à jour avec succès ✅</p>
            )}
        </div>
    );
}
