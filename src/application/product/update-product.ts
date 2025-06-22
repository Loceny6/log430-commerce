import { IProductRepository } from '@/domains/product/product.repository'

interface UpdateProductInput {
  productId: number
  name?: string
  description?: string
  price?: number,
  category?:string
}

export async function updateProduct(input: UpdateProductInput, repo: IProductRepository) {
  return await repo.update(input)
}
