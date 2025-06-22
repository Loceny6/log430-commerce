import { Store } from "./store.entity";
import {Stock} from "@/domains/stock/stock.entity.ts";

export interface IStoreRepository {
  update(data: { storeId: number; name?: string; adresse?: string; type?: string }): Promise<Store>
  findById(storeId: number): Promise<Store | null>
  findStoreStocksByStoreId(storeId: number, skip:number, itemsByPage:number): Promise<Stock[]>
  countByStoreId(storeId: number): Promise<number>
}