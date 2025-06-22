import { Store } from "./store.entity";

export interface IStoreRepository {
  update(data: { storeId: number; name?: string; adresse?: string; type?: string }): Promise<Store>
  findById(storeId: number): Promise<Store | null>
}