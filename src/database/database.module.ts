import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from 'src/auth/entities/user';
import { Item } from 'src/items/entities/item';
import { InMemoryUserRepository } from './in-memory-user.repository';
import { PgUserRepository } from './pg-user.repository';
import { InMemoryItemRepository } from './in-memory-item.repository';
import { PgItemRepository } from './pg-item.repository';

@Module({
    imports: [TypeOrmModule.forFeature([User, Item])],
    providers: [
        PgUserRepository,
        InMemoryUserRepository,
        PgItemRepository,
        InMemoryItemRepository,
    ],
    exports: [
        PgUserRepository,
        InMemoryUserRepository,
        PgItemRepository,
        InMemoryItemRepository,
        TypeOrmModule,
    ],
})
export class DatabaseModule {}
