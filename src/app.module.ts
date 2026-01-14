import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { DatabaseModule } from './database/database.module';
import { ConfigModule } from '@nestjs/config';
import { ItemsModule } from './items/items.module';
import { TransactionsModule } from './transactions/transactions.module';

@Module({
    imports: [
        AuthModule,
        ItemsModule,
        TransactionsModule,
        DatabaseModule,
        ConfigModule.forRoot({
            isGlobal: true
        })
    ],
    controllers: [AppController],
    providers: [AppService],
})
export class AppModule { }
