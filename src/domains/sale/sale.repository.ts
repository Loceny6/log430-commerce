import { SaleSummary } from "./sale.entity";

export interface ISaleRepository {
  getSalesSummary(from: Date, to: Date): Promise<SaleSummary>;
}
