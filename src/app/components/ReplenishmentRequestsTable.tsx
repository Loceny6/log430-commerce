'use client';

import { useState } from 'react';
import { acceptRequest, rejectRequest } from '@/app/actions/handleRequest.ts';

type Request = {
    id: number;
    quantity: number;
    store: { id: number; name: string };
    product: { id: number; name: string };
    status: string;
    productId: number;
    storeId: number;
    availableQuantity: number;
    currentQuantityInStore: number;
};

type Props = {
    requests: Request[];
};

export default function ReplenishmentRequestsTable({ requests }: Props) {
    // Regrouper les requêtes par magasin
    const grouped = requests.reduce<Record<string, Request[]>>((acc, req) => {
        const key = req.store.name;
        acc[key] = acc[key] || [];
        acc[key].push(req);
        return acc;
    }, {});

    const [updatingId, setUpdatingId] = useState<number | null>(null);

    return (
        <div className="space-y-8 mt-6">
            {Object.entries(grouped).map(([storeName, storeRequests]) => (
                <div key={storeName} className="border rounded-lg shadow p-4 bg-white">
                    <h2 className="text-lg font-semibold mb-4">Magasin : {storeName}</h2>

                    <table className="w-full text-sm border">
                        <thead className="bg-gray-100">
                        <tr>
                            <th className="text-left border-r p-2">Produit</th>
                            <th className="text-left border-r p-2">Quantité en magasin</th>
                            <th className="text-left border-r p-2">Quantité demandée</th>
                            <th className="text-left border-r p-2">Quantité centre logistique</th>
                            <th className="text-left p-2">Actions</th>
                        </tr>
                        </thead>
                        <tbody>
                        {storeRequests.map((req) => (
                            <tr key={req.id} className="">
                                <td className="p-2 border-r border-t">{req.product.name}</td>
                                <td className="p-2 border-r border-t">{req.currentQuantityInStore}</td>
                                <td className="p-2 border-r border-t">{req.quantity}</td>
                                <td className="p-2 border-r border-t">{req.availableQuantity}</td>
                                <td className="p-2 border-r border-t space-x-2">
                                    <button
                                        onClick={async () => {
                                            setUpdatingId(req.id);
                                            await acceptRequest(req.id);
                                            window.location.reload();
                                        }}
                                        disabled={updatingId === req.id}
                                        className="px-3 py-1 bg-green-600 text-white rounded hover:bg-green-700 disabled:opacity-50"
                                    >
                                        Accepter
                                    </button>
                                    <button
                                        onClick={async () => {
                                            setUpdatingId(req.id);
                                            await rejectRequest(req.id);
                                            window.location.reload();
                                        }}
                                        disabled={updatingId === req.id}
                                        className="px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700 disabled:opacity-50"
                                    >
                                        Rejeter
                                    </button>
                                </td>
                            </tr>
                        ))}
                        </tbody>
                    </table>
                </div>
            ))}
        </div>
    );
}
