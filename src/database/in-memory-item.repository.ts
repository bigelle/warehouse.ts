import { Injectable } from "@nestjs/common";
import { Item } from "src/items/entities/item";
import { ItemRepository } from "./item.repository.abstract";

@Injectable()
export class InMemoryItemRepository extends ItemRepository {
    private items: Item[] = [];

    constructor() {
        super()
    }

    async getAllItems(page: number, quantity: number): Promise<Item[]> {
        const start = page * quantity;
        const end = (page + 1) * quantity;
        return this.items.slice(start, end)
    }

    async getItemByUuid(uuid: string): Promise<Item> {
        const item = this.items.find(i => i.uuid === uuid);

        if (!item) {
            throw new Error("item not found");
        }

        return item;
    }

    async createItem(name: string, description?: string, quantity: number = 0): Promise<Item> {
        const now = new Date;
        const item = {
            uuid: crypto.randomUUID(),
            name: name,
            description: description,
            quantity: quantity,
            created_at: now,
            updated_at: now,
        }

        this.items.push(item);
        return item;
    }

    async updateItem(uuid: string, name?: string, description?: string): Promise<Item> {
        const item = await this.getItemByUuid(uuid);

        if (name !== undefined) {
            item.name = name;
        }
        if (description !== undefined) {
            item.description = description;
        }

        item.updated_at = new Date();
        return item;
    }

    async deleteItem(uuid: string): Promise<void> {
        const index = this.items.findIndex(i => i.uuid === uuid);
        if (index === -1) {
            throw new Error("item not found");
        }
        this.items.splice(index, 1);
    }

    async adjustStock(uuid: string, delta: number): Promise<Item> {
        const item = await this.getItemByUuid(uuid);
        item.quantity += delta;
        item.updated_at = new Date();
        return item;
    }
}
