import { Injectable } from "@nestjs/common";
import { Item } from "src/items/entities/item";
import { ItemCursor, ItemRepository } from "./item.repository.abstract";
import { Transaction } from "typeorm";

@Injectable()
export class InMemoryItemRepository extends ItemRepository {
    private items: Item[] = [];

    constructor() {
        super()
    }

    async getAllItems(limit: number, cursor?: ItemCursor): Promise<Item[]> {
        let items = [...this.items].sort((a, b) => {
            const created = b.created_at.getTime() - a.created_at.getTime();
            if (created !== 0) return created;
            return b.uuid.localeCompare(a.uuid);
        });

        if (cursor) {
            const cursorDate = cursor.date ? new Date(cursor.date) : undefined;
            if (cursorDate && Number.isNaN(cursorDate.getTime())) {
                throw new Error("Invalid cursor date");
            }


            if (cursorDate && cursor?.uuid) {
                items = items.filter((i) =>
                    i.created_at < cursorDate
                    || (i.created_at.getTime() === cursorDate.getTime() && i.uuid < cursor.uuid)
                );
            }
        }

        return items.slice(0, limit);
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
            transactions: [],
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
