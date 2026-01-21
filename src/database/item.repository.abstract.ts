import { Item } from "src/items/entities/item";

export type ItemCursor = {
    date: string, //ISO
    uuid: string,
}

export abstract class ItemRepository {
    abstract getAllItems(limit: number, cursor?: ItemCursor): Promise<Item[]>;
    abstract getItemByUuid(uuid: string): Promise<Item>;
    abstract createItem(name: string, description?: string, quantity?: number): Promise<Item>;
    abstract updateItem(uuid: string, name?: string, description?: string): Promise<Item>;
    abstract deleteItem(uuid: string): Promise<void>;
    abstract adjustStock(uuid: string, delta: number): Promise<Item>;
}
