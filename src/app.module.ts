import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { DatabaseModule } from './database/database.module';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { ItemsModule } from './items/items.module';
import { TransactionsModule } from './transactions/transactions.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './auth/entities/user';
import { Item } from './items/entities/item';
import { BullModule } from '@nestjs/bullmq';
import { TransactionQueueModule } from './transaction-queue/transaction-queue.module';
import { Transaction } from './transactions/entities/transaction';
import { CacheModule } from '@nestjs/cache-manager';

@Module({
    imports: [
        AuthModule,
        ItemsModule,
        TransactionsModule,
        DatabaseModule,
        ConfigModule.forRoot({
            isGlobal: true,
            envFilePath: process.env.ENV_FILE || ".env"
        }),
        TypeOrmModule.forRootAsync({
            inject: [ConfigService],
            useFactory: (config: ConfigService) => {
                if (config.get("DB_DRIVER") !== "pg") {
                    return {
                        type: "sqlite",
                        database: ":memory:",
                        entities: [User, Item,Transaction],
                        synchronize: false,
                    }
                }

                return {
                    type: "postgres",
                    host: config.getOrThrow("PG_HOST"),
                    port: config.getOrThrow("PG_PORT"),
                    username: config.getOrThrow("PG_USERNAME"),
                    password: config.getOrThrow("PG_PASSWORD"),
                    database: config.getOrThrow("PG_DB"),
                    entities: [User, Item, Transaction],
                    synchronize: true,
                }
            },
        }),
        BullModule.forRootAsync({
            inject: [ConfigService],
            useFactory: (config: ConfigService) => ({
                connection: {
                    host: config.getOrThrow("REDIS_HOST"),
                    port: config.getOrThrow("REDIS_PORT"),
                    username: config.getOrThrow("REDIS_USERNAME"),
                    password: config.getOrThrow("REDIS_PASSWORD")
                }
            })
        }),
        TransactionQueueModule,
        CacheModule.register({
            isGlobal: true,
            ttl: 30*1000,
        }),
    ],
    controllers: [AppController],
    providers: [AppService],
})
export class AppModule { }
