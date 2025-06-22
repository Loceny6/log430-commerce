import { IProductRepository } from '@/domains/product/product.repository'
import { Product } from '@/domains/product/product.entity'

interface CreateProductInput {
  name: string
  description: string
  price: number
  stock: number
}


export async function createProduct(input: CreateProductInput, repo: IProductRepository) {
  const product = Product.create(input)
  return await repo.save(product)
}
