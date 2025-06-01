import {prisma} from '@/lib/prisma'
import {cookies} from "next/headers";

export async function consultStoreStocks() {
  const cookieStore = await cookies()
  const storeID = cookieStore.get('storeId')?.value
  const storeId = parseInt(storeID!)
  const stocks = await prisma.stock.findMany({
    where: { storeId },
    include: {
      store: true,
      product: true,
    },
  })

  const store = stocks.length > 0 ? stocks[0].store : await prisma.store.findUnique({ where: { id: storeId } })

  return {store, stocks }
}

export async function consultProductStock(productId: number) {
  const cookieStore = await cookies()
  const storeID = cookieStore.get('storeId')?.value
  const storeId = parseInt(storeID!)
  const stocks = await prisma.stock.findMany({
    where: { productId,storeId },
    include: {
      store: true,
      product: true,
    },
  })

  const product = stocks.length > 0 ? stocks[0].product : await prisma.product.findUnique({ where: { id: productId } })

  return { product, stocks, storeId }
}

export async function getAllProductStocks() {
  return prisma.stock.findMany({
    include: {
      product: true,
      store: true,
    },
    orderBy: {
      productId: 'asc',
    },
  });
}