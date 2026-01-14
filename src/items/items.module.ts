import { Module } from "@nestjs/common";
import { ItemsController } from "./items.controller";
import { ItemsService } from "./items.service";
import { ITEM_REPOSITORY } from "src/database/item.repository.token";
import { InMemoryItemRepository } from "src/database/in-memory-item.repository";
import { AuthModule } from "src/auth/auth.module";
import { RolesGuard } from "src/roles/roles.guard";
import { TransactionsModule } from "src/transactions/transactions.module";

@Module({
    controllers: [ItemsController],
    imports: [AuthModule, TransactionsModule],
    providers: [
        ItemsService,
        RolesGuard,
        {
            provide: ITEM_REPOSITORY,
            useClass: InMemoryItemRepository,
        },
    ],
})
export class ItemsModule { }
