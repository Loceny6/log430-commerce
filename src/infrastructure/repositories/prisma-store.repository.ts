import { Stock } from "@/domains/stock/stock.entity";
import {Store} from "@/domains/store/store.entity"
import {IStoreRepository} from "@/domains/store/store.repository"
import {prisma} from "@/lib/prisma"

export class PrismaStoreRepository implements IStoreRepository {
  findStoreStocksByStoreId(storeId: number, skip: number, itemsByPage: number): Promise<Stock[]> {
      return prisma.stock.findMany({
        where: { storeId },
        skip,
        take: itemsByPage,
        include: {
          product: {
            select: {
              id: true,
              name: true,
              price: true,
              category: true,
            },
          },
        },
      })
  }
  countByStoreId(storeId: number): Promise<number> {
    return prisma.stock.count({
      where: { storeId }
    })
  }

  async update(data:{ storeId: number; name?: string; adresse?: string; type?: string }) {
    const updated = await prisma.store.update( {where: { id: data.storeId }, data:{name:data.name, adresse:data.adresse

    }})
    return new Store(
        updated.id,
        updated.headOfficeId,
        updated.name,
        updated.adresse,
        updated.type,
    )
  }

  async findById(storeId: number): Promise<Store | null> {
    const s = await prisma.store.findUnique({ where: { id: storeId } })
    if (!s) return null
    return new Store(s.id,s.headOfficeId, s.name, s.adresse, s.type)
  }
}
