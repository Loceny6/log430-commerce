import { ISaleRepository } from '@/domains/sale/sale.repository'

export async function generateSalesReport(from: Date, to: Date, repo: ISaleRepository) {
  return await repo.getSalesSummary(from, to)
}