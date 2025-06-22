import { Store } from "@/domains/store/store.entity"
import { IStoreRepository } from "@/domains/store/store.repository"
import { prisma } from "@/lib/prisma"

export class PrismaStoreRepository implements IStoreRepository {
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
