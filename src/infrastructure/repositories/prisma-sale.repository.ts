import { SaleSummary } from "@/domains/sale/sale.entity";
import { ISaleRepository } from "@/domains/sale/sale.repository";
import { prisma } from "@/lib/prisma";

export class PrismaSaleRepository implements ISaleRepository {
  async getSalesSummary(start: Date, end: Date): Promise<SaleSummary> {
    const sales = await prisma.sale.findMany({
      where: {
        date: {
          gte: start,
          lte: end,
        },
      },
      include: {
        items: {
          include: {
            product: true,
          },
        },
      },
    });

    let totalRevenue = 0;
    const totalSales = sales.length;
    const productStats: Record<
      number,
      { name: string; quantity: number; revenue: number }
    > = {};

    for (const sale of sales) {
      for (const item of sale.items) {
        const revenue = item.quantity * item.product.price;
        totalRevenue += revenue;

        if (!productStats[item.productId]) {
          productStats[item.productId] = {
            name: item.product.name,
            quantity: 0,
            revenue: 0,
          };
        }

        productStats[item.productId].quantity += item.quantity;
        productStats[item.productId].revenue += revenue;
      }
    }

    const topProducts = Object.entries(productStats)
      .map(([productId, stats]) => ({
        productId: Number(productId),
        ...stats,
      }))
      .sort((a, b) => b.revenue - a.revenue)
      .slice(0, 5);

    return {
      totalRevenue: parseFloat(totalRevenue.toFixed(2)),
      totalSales,
      topProducts
    };
  }
}
