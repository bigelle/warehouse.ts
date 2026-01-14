import { Injectable } from "@nestjs/common";
import { Item } from "src/items/entities/item";
import { ItemRepository } from "./item.repository.abstract";

@Injectable()
export class InMemoryItemRepository implements ItemRepository {
    private items: Item[] = [];

    constructor() {
        this.items.push(
            new Item("Widget A", "Standard widget", 120),
            new Item("Gizmo B", "High-torque gizmo", 45),
            new Item("Bolt Pack", "Box of 50 bolts", 300),
        );
    }

    getAllItems(): Item[] {
        return [...this.items];
    }

    getItemByUuid(uuid: string): Item {
        const item = this.items.find(i => i.uuid === uuid);

        if (!item) {
            throw new Error("item not found");
        }

        return item;
    }

    createItem(name: string, description?: string, quantity: number = 0): [string, Date] {
        const item = new Item(name, description, quantity);
        this.items.push(item);
        return [item.uuid, new Date()];
    }

    updateItem(uuid: string, name?: string, description?: string): Item {
        const item = this.getItemByUuid(uuid);

        if (name !== undefined) {
            item.name = name;
        }
        if (description !== undefined) {
            item.description = description;
        }

        item.updated_at = new Date();
        return item;
    }

    deleteItem(uuid: string): void {
        const index = this.items.findIndex(i => i.uuid === uuid);
        if (index === -1) {
            throw new Error("item not found");
        }
        this.items.splice(index, 1);
    }

    adjustStock(uuid: string, delta: number): Item {
        const item = this.getItemByUuid(uuid);
        item.quantity += delta;
        item.updated_at = new Date();
        return item;
    }
}
