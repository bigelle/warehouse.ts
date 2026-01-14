import { Item } from "src/items/entities/item";

export abstract class ItemRepository {
    abstract getAllItems(): Item[];
    abstract getItemByUuid(uuid: string): Item;
    abstract createItem(name: string, description?: string, quantity?: number): [string, Date];
    abstract updateItem(uuid: string, name?: string, description?: string): Item;
    abstract deleteItem(uuid: string): void;
    abstract adjustStock(uuid: string, delta: number): Item;
}
