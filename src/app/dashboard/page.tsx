import { prisma } from '@/lib/prisma'
import DashboardClient from './DashboardClient'
// import {Product, Sale, SaleItem, Stock, Store} from "@prisma/client";

export default async function DashboardPage() {

    const stores = await prisma.store.findMany({
        include: {
            sales: {
                include: {
                    items: {
                        include: {
                            product: true
                        }
                    }
                }
            },
            stocks: {
                include: {
                    product: true
                }
            }
        }
    })


    return <DashboardClient stores={stores} />
}
