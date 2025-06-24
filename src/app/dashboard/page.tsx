import { prismaClient } from '@/infrastructure/prisma/prisma-client.ts'
import DashboardClient from './DashboardClient'
// import {Product, Sale, SaleItem, Stock, Store} from "@prismaClient/client";

export default async function DashboardPage() {

    const stores = await prismaClient.store.findMany({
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
