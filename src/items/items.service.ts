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
import { ListItemsDto } from "./dto/list-items.dto";
import { CreateItemResponseDto } from "./dto/create-item-response.dto";
import { ItemResponseDto } from "./dto/item-response.dto";
import { DeleteItemResponseDto } from "./dto/delete-item-response.dto";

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

    async listItems(dto: ListItemsDto = {}): Promise<ItemResponseDto[]> {
        let page = dto.page ?? 1;
        let limit = dto.limit ?? 20;

        const items = await this.items.getAllItems(page, limit);
        return items.map(item => this.toItemResponse(item));
    }

    async getItem(uuid: string): Promise<ItemResponseDto> {
        const item = await this.items.getItemByUuid(uuid);
        return this.toItemResponse(item);
    }

    async createItem(dto: CreateItemDto): Promise<CreateItemResponseDto> {
        const quantity = dto.quantity ?? 0;
        if (quantity < 0) {
            throw new BadRequestException("quantity must be zero or greater");
        }

        const item = await this.items.createItem(dto.name, dto.description, quantity);
        return {
            uuid: item.uuid,
            created_at: item.created_at
        }
    }

    async updateItem(uuid: string, dto: UpdateItemDto): Promise<ItemResponseDto> {
        const item = await this.items.updateItem(uuid, dto.name, dto.description);
        return this.toItemResponse(item);
    }

    async deleteItem(uuid: string): Promise<DeleteItemResponseDto> {
        await this.items.deleteItem(uuid);
        return { ok: true };
    }

    async restock(uuid: string, quantity: number, user: RequestUser): Promise<ItemResponseDto> {
        if (quantity <= 0) {
            throw new BadRequestException("quantity must be greater than zero");
        }

        const item = await this.items.adjustStock(uuid, quantity);
        this.publishTransaction(user, TransactionAction.Restock, quantity, item);
        return this.toItemResponse(item);
    }

    async withdraw(uuid: string, quantity: number, user: RequestUser): Promise<ItemResponseDto> {
        if (quantity <= 0) {
            throw new BadRequestException("quantity must be greater than zero");
        }

        const updated = await this.items.adjustStock(uuid, -quantity);
        this.publishTransaction(user, TransactionAction.Withdraw, quantity, updated);
        return this.toItemResponse(updated);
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

    private toItemResponse(item: Item): ItemResponseDto {
        return {
            uuid: item.uuid,
            name: item.name,
            description: item.description,
            quantity: item.quantity,
            created_at: item.created_at,
            updated_at: item.updated_at,
        };
    }
}
