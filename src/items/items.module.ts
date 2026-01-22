import { Logger, Module } from "@nestjs/common";
import { ItemsController } from "./items.controller";
import { ItemsService } from "./items.service";
import { ITEM_REPOSITORY } from "src/database/item.repository.token";
import { InMemoryItemRepository } from "src/database/in-memory-item.repository";
import { AuthModule } from "src/auth/auth.module";
import { RolesGuard } from "src/roles/roles.guard";
import { TransactionsModule } from "src/transactions/transactions.module";
import { ConfigService } from "@nestjs/config";
import { PgItemRepository } from "src/database/pg-item.repository";
import { DatabaseModule } from "src/database/database.module";
import { TransactionQueueModule } from "src/transaction-queue/transaction-queue.module";
import { CacheModule } from "@nestjs/cache-manager";

@Module({
    controllers: [ItemsController],
    providers: [
        ItemsService,
        RolesGuard,
        {
            provide: ITEM_REPOSITORY,
            useFactory: (
                config: ConfigService,
                pgRepo: PgItemRepository,
                memRepo: InMemoryItemRepository,
            ) => {
                const logger = new Logger('UserRepo');
                const driver = config.getOrThrow<'pg' | 'memory'>('DB_DRIVER');

                if (driver === 'pg') {
                    logger.log('Using PgUserRepository');
                    return pgRepo;
                }

                logger.warn('Using InMemoryUserRepository');
                return memRepo;
            },
            inject: [ConfigService, PgItemRepository, InMemoryItemRepository],
        }
    ],
    imports: [
        AuthModule,
        TransactionsModule,
        DatabaseModule,
        TransactionQueueModule,
    ],
})
export class ItemsModule { }
