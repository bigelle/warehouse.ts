import { DataSource, DeleteResult, Repository, UpdateResult } from "typeorm";
import { ItemCursor, ItemRepository } from "./item.repository.abstract";
import { Item } from "src/items/entities/item";
import { BadRequestException, ConflictException, Injectable, InternalServerErrorException, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";

@Injectable()
export class PgItemRepository extends ItemRepository {
    constructor(
        private readonly datasource: DataSource,
        @InjectRepository(Item)
        private readonly repo: Repository<Item>
    ) {
        super()
    }

    async getAllItems(limit: number, cursor?: ItemCursor): Promise<Item[]> {
        const qb = this.repo.createQueryBuilder('e')
            .orderBy("e.created_at", "DESC")
            .addOrderBy("e.uuid", "DESC")
            .take(limit);

        if (cursor) {
            const cursorDate = cursor.date
                ? new Date(cursor.date)
                : undefined;

            if (cursorDate && Number.isNaN(cursorDate.getTime())) {
                throw new BadRequestException('Invalid cursor date');
            }

            if (cursorDate && cursor?.uuid) {
                qb.andWhere(
                    '(i.createdAt < :dt) OR (i.createdAt = :dt AND i.uuid < :uuid)',
                    {
                        dt: cursorDate,
                        uuid: cursor.uuid,
                    },
                );
            }
        }

        return await qb.getMany()
    }

    async getItemByUuid(uuid: string): Promise<Item> {
        const item = await this.repo.findOne({
            where: { uuid },
        })

        if (!item) {
            throw new NotFoundException("Item not found")
        }

        return item
    }

    async createItem(name: string, description?: string, quantity?: number): Promise<Item> {
        try {
            return await this.repo.save(
                this.repo.create({ name, description, quantity })
            )
        } catch (e: any) {
            if (e?.code === "23505") {
                throw new ConflictException("Item already exists")
            }
            throw e;
        }

    }

    async updateItem(uuid: string, name?: string, description?: string): Promise<Item> {
        const partial: Partial<Item> = {};
        if (name !== undefined) partial.name = name;
        if (name !== undefined) partial.description = description;

        let result: UpdateResult;

        try {
            result = await this.repo.update({ uuid }, partial);
        } catch (e: any) {
            if (e.code === "23505") {
                throw new ConflictException("Item already exists");
            }
            throw e;
        }

        if (result.affected === 0) {
            throw new NotFoundException("Item not found");
        }

        const item = await this.repo.findOneBy({ uuid });

        if (!item) {
            throw new InternalServerErrorException("Item disappeared after update");
        }

        return item;
    }

    async deleteItem(uuid: string): Promise<void> {
        let result: DeleteResult;

        try {
            result = await this.repo.delete({ uuid });
        } catch (e: any) {
            throw e;
        }

        if (result.affected === 0) {
            throw new NotFoundException("Item not found")
        }

        return
    }

    async adjustStock(uuid: string, delta: number): Promise<Item> {
        return this.datasource.transaction(async (manager) => {
            const item = await manager.findOne(Item, {
                where: { uuid },
                lock: { mode: "pessimistic_write" }, // FOR UPDATE
            });

            if (!item) {
                throw new NotFoundException("Item not found");
            }

            const next = item.quantity + delta;
            if (next < 0) {
                throw new BadRequestException("Insufficient stock");
            }

            item.quantity = next;
            await manager.save(Item, item);

            return item;
        });
    }
}
