export class Product {
  constructor(
    public readonly id: number | null,
    public name: string,
    public description: string | null,
    public category: string | null,
    public price: number,
    public createdAt?: Date,
    public updatedAt?: Date
  ) {}

  static create({
    name,
    description,
    category,
    price
  }: {
    name: string
    description?: string
    category?: string
    price: number
  }): Product {
    return new Product(
      null,
      name,
      description ?? null,
      category ?? null,
      price,
      new Date(),
      new Date()
    )
  }
  

  update(data: Partial<Omit<Product, 'id' | 'update'>>): void {
    if (data.name !== undefined) this.name = data.name
    if (data.description !== undefined) this.description = data.description
    if (data.category !== undefined) this.category = data.category
    if (data.price !== undefined) this.price = data.price
    if (data.updatedAt !== undefined) this.updatedAt = data.updatedAt
  }
}
