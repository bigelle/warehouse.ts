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
                        entities: [User, Item],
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
                    entities: [User, Item],
                    synchronize: true,
                }
            }
        })
    ],
    controllers: [AppController],
    providers: [AppService],
})
export class AppModule { }
