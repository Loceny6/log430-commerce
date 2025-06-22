import { IStockRepository } from '@/domains/stock/stock.repository'
import { Stock } from '@/domains/stock/stock.entity'
import {prisma} from "@/lib/prisma.ts";


export class PrismaStockRepository implements IStockRepository {
    async findByStoreId(storeId: number): Promise<Stock[]> {
        const records = await prisma.stock.findMany({
            where: { storeId },
            select: {
                productId: true,
                storeId: true,
                quantity: true
            }
        })

        return records.map((record) => ({
            productId: record.productId,
            storeId: record.storeId,
            quantity: record.quantity
        }))
    }
}
