import { Logger, Module } from '@nestjs/common';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { USER_REPOSITORY } from 'src/database/user.repository.token';
import { InMemoryUserRepository } from 'src/database/in-memory-user.repository';
import { PgUserRepository } from 'src/database/pg-user.repository';
import { JwtModule } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { AuthGuard } from './auth.guard';
import { DatabaseModule } from 'src/database/database.module';

@Module({
    controllers: [AuthController],
    providers: [
        AuthService,
        AuthGuard,

        {
            provide: USER_REPOSITORY,
            useFactory: (
                config: ConfigService,
                pgRepo: PgUserRepository,
                memRepo: InMemoryUserRepository,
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
            inject: [ConfigService, PgUserRepository, InMemoryUserRepository],
        }
    ],
    imports: [
        DatabaseModule,
        JwtModule.registerAsync({
            inject: [ConfigService],
            useFactory: (config: ConfigService) => ({
                secret: config.getOrThrow<string>("JWT_SECRET"),
                signOptions: { expiresIn: '1h' }
            })
        })
    ],
    exports: [AuthService, AuthGuard, JwtModule],
})
export class AuthModule { }
