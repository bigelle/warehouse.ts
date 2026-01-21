import { Inject, Injectable, BadRequestException } from "@nestjs/common";
import { ITEM_REPOSITORY } from "src/database/item.repository.token";
import { ItemRepository } from "src/database/item.repository.abstract";
import { CreateItemDto } from "./dto/create-item.dto";
import { UpdateItemDto } from "./dto/update-item.dto";
import { Item } from "./entities/item";
import { TransactionAction } from "src/transactions/transaction-action.enum";
import { UserRole } from "src/roles/role.enum";
import { ListItemsDto } from "./dto/list-items.dto";
import { CreateItemResponseDto } from "./dto/create-item-response.dto";
import { ItemResponseDto } from "./dto/item-response.dto";
import { DeleteItemResponseDto } from "./dto/delete-item-response.dto";
import { TransactionQueueService } from "src/transaction-queue/transaction-queue.service";
import { ItemWithdrawDto } from "./dto/item-withdraw.dto";
import { ItemRestockDto } from "./dto/item-restock.dto";
import { AdjustStockDto } from "./dto/adjust-stock.dto";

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
        private readonly queue: TransactionQueueService,
    ) { }

    async listItems(dto: ListItemsDto = {}): Promise<ItemResponseDto[]> {
        const limit = dto.limit ?? 20;
        const items = await this.items.getAllItems(limit);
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

    async restock(user_uuid: string, item_uuid: string, dto: AdjustStockDto): Promise<ItemResponseDto> {
        if (dto.quantity <= 0) {
            throw new BadRequestException("quantity must be greater than zero");
        }

        const item = await this.items.adjustStock(item_uuid, dto.quantity);
        await this.queue.enqueuePublishTransaction({
            requestID: crypto.randomUUID(), //FIXME: get from middleware
            userUUID: user_uuid,
            itemUUID: item_uuid,
            quantity: dto.quantity,
            action: TransactionAction.Restock,
            createdAtISO: new Date().toISOString(),
        });
        return this.toItemResponse(item);
    }

    async withdraw(user_uuid: string, item_uuid: string, dto: AdjustStockDto): Promise<ItemResponseDto> {
        if (dto.quantity <= 0) {
            throw new BadRequestException("quantity must be greater than zero");
        }

        const updated = await this.items.adjustStock(item_uuid, -dto.quantity);
        await this.queue.enqueuePublishTransaction({
            requestID: crypto.randomUUID(), //FIXME: get from middleware
            userUUID: user_uuid,
            itemUUID: item_uuid,
            quantity: dto.quantity,
            action: TransactionAction.Withdraw,
            createdAtISO: new Date().toISOString(),
        });
        return this.toItemResponse(updated);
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
