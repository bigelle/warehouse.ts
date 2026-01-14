import { Inject, Injectable, BadRequestException } from "@nestjs/common";
import { ITEM_REPOSITORY } from "src/database/item.repository.token";
import { ItemRepository } from "src/database/item.repository.abstract";
import { CreateItemDto } from "./dto/create-item.dto";
import { UpdateItemDto } from "./dto/update-item.dto";
import { Item } from "./entities/item";
import { TRANSACTION_BROKER } from "src/transactions/transaction-broker.token";
import { TransactionBroker } from "src/transactions/transaction-broker.abstract";
import { TransactionAction } from "src/transactions/transaction-action.enum";
import { TransactionEventDto } from "src/transactions/dto/transaction-event.dto";
import { UserRole } from "src/roles/role.enum";

export interface RequestUser {
    sub: string;
    username: string;
    role: UserRole;
}

@Injectable()
export class ItemsService {
    constructor(
        @Inject(ITEM_REPOSITORY)
        private readonly items: ItemRepository,
        @Inject(TRANSACTION_BROKER)
        private readonly broker: TransactionBroker,
    ) { }

    listItems(): Item[] {
        return this.items.getAllItems();
    }

    getItem(uuid: string): Item {
        return this.items.getItemByUuid(uuid);
    }

    createItem(dto: CreateItemDto): Item {
        const quantity = dto.quantity ?? 0;
        if (quantity < 0) {
            throw new BadRequestException("quantity must be zero or greater");
        }

        const [uuid] = this.items.createItem(dto.name, dto.description, quantity);
        return this.items.getItemByUuid(uuid);
    }

    updateItem(uuid: string, dto: UpdateItemDto): Item {
        return this.items.updateItem(uuid, dto.name, dto.description);
    }

    deleteItem(uuid: string): void {
        this.items.deleteItem(uuid);
    }

    restock(uuid: string, quantity: number, user: RequestUser): Item {
        if (quantity <= 0) {
            throw new BadRequestException("quantity must be greater than zero");
        }

        const item = this.items.adjustStock(uuid, quantity);
        this.publishTransaction(user, TransactionAction.Restock, quantity, item);
        return item;
    }

    withdraw(uuid: string, quantity: number, user: RequestUser): Item {
        if (quantity <= 0) {
            throw new BadRequestException("quantity must be greater than zero");
        }

        const item = this.items.getItemByUuid(uuid);
        if (item.quantity < quantity) {
            throw new BadRequestException("not enough stock available");
        }

        const updated = this.items.adjustStock(uuid, -quantity);
        this.publishTransaction(user, TransactionAction.Withdraw, quantity, updated);
        return updated;
    }

    private publishTransaction(
        user: RequestUser,
        action: TransactionAction,
        quantity: number,
        item: Item,
    ): void {
        const description = `${action} for ${item.name} (${item.uuid})`;
        const event = new TransactionEventDto(
            user.sub,
            user.username,
            action,
            quantity,
            description,
        );
        this.broker.publish(event);
    }
}
