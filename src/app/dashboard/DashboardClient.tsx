'use client'
/* eslint-disable @typescript-eslint/no-explicit-any */

import { useMemo } from 'react'
import {
    LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts'
import { format, subDays, startOfDay } from 'date-fns'
import { Store, Sale, SaleItem, Product, Stock } from '@prisma/client'
type StoreWithRelations = Store & {
    sales: (Sale & {
        items: (SaleItem & {
            product: Product
        })[]
    })[]
    stocks: (Stock & {
        product: Product
    })[]
}
type SaleType = Sale & {
    items: SaleItem[]
}


type Props = {
    stores: StoreWithRelations[]
}
export default function DashboardClient({ stores }: Props) {
    const dashboardData = useMemo(() => {
        return stores.map(store => {
            const totalRevenue = store.sales.reduce((sum: number, sale: SaleType) => {
                return sum + sale.items.reduce((itemSum: number, item: any) => {
                    return itemSum + item.quantity * item.product.price
                }, 0)
            }, 0)

            const outOfStock = store.stocks.filter((s: any) => s.quantity === 0)
            const overstocked = store.stocks.filter((s: any) => s.quantity > 50)

            const trends = calculateTrends(store.sales)
            return {
                name: store.name,
                revenue: totalRevenue,
                outOfStock,
                overstocked,
                trends
            }
        })
    }, [stores])

    return (
        <main className="p-6">
            <h1 className="text-2xl font-bold mb-6">Tableau de bord des magasins</h1>

            <table className="w-full table-auto border">
                <thead>
                <tr className="bg-gray-200 text-black">
                    <th className="border px-4 py-2 text-left">Magasin</th>
                    <th className="border px-4 py-2 text-left">{"Chiffre d'affaires"}</th>
                    <th className="border px-4 py-2 text-left">Ruptures de stock</th>
                    <th className="border px-4 py-2 text-left">Surstocks</th>
                </tr>
                </thead>
                <tbody>
                {dashboardData.map((store, index) => (
                    <tr key={index} className="border-t">
                        <td className="border px-4 py-2">{store.name}</td>
                        <td className="border px-4 py-2">{store.revenue.toFixed(2)} $</td>
                        <td className="border px-4 py-2">
                            {store.outOfStock.map((p: any) => p.product.name).join(', ') || 'Aucun'}
                        </td>
                        <td className="border px-4 py-2">
                            {store.overstocked.map((p: any) => `${p.product.name} (${p.quantity})`).join(', ') || 'RAS'}
                        </td>
                    </tr>
                ))}
                </tbody>
            </table>

            <h2 className="text-xl font-semibold mt-10 mb-4">Tendances hebdomadaires</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {dashboardData.map((store, index) => (
                    <div key={index} className="p-4 border rounded shadow">
                        <h3 className="font-bold mb-2">{store.name}</h3>
                        <ResponsiveContainer width="100%" height={200}>
                            <LineChart data={store.trends}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="date" />
                                <YAxis />
                                <Tooltip />
                                <Legend />
                                <Line type="monotone" dataKey="total" stroke="#2563eb" />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                ))}
            </div>
        </main>
    )
}

function calculateTrends(sales: any[]) {
    const days = Array.from({ length: 7 }, (_, i) => {
        const d = startOfDay(subDays(new Date(), 6 - i))
        return { date: format(d, 'yyyy-MM-dd'), total: 0 }
    })

    for (const sale of sales) {
        const dateKey = format(startOfDay(new Date(sale.date)), 'yyyy-MM-dd')
        const entry = days.find(d => d.date === dateKey)
        if (entry) {
            const totalSale = sale.items.reduce(
                (sum: number, item: any) => sum + item.quantity * item.product.price,
                0
            )
            entry.total += totalSale
        }
    }
    return days
}
