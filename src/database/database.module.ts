import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from 'src/auth/entities/user';
import { Item } from 'src/items/entities/item';
import { InMemoryUserRepository } from './in-memory-user.repository';
import { PgUserRepository } from './pg-user.repository';
import { InMemoryItemRepository } from './in-memory-item.repository';
import { PgItemRepository } from './pg-item.repository';
import { PgTransactionRepository } from './pg-transaction.repository';
import { InMemoryTransactionRepository } from './in-memory-transaction.repository';
import { Transaction } from 'src/transactions/entities/transaction';

@Module({
    imports: [TypeOrmModule.forFeature([User, Item,Transaction])],
    providers: [
        PgUserRepository,
        InMemoryUserRepository,
        PgItemRepository,
        InMemoryItemRepository,
        PgTransactionRepository,
        InMemoryTransactionRepository,
    ],
    exports: [
        PgUserRepository,
        InMemoryUserRepository,
        PgItemRepository,
        InMemoryItemRepository,
        PgTransactionRepository,
        InMemoryTransactionRepository,
        TypeOrmModule,
    ],
})
export class DatabaseModule {}
