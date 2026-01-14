import { Module } from '@nestjs/common';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { USER_REPOSITORY } from 'src/database/user.repository.token';
import { InMemoryUserRepository } from 'src/database/in-memory-user.repository';
import { PgUserRepository } from 'src/database/pg-user.repository';
import { JwtModule } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { AuthGuard } from './auth.guard';

@Module({
    controllers: [AuthController],
    providers: [
        AuthService,
        AuthGuard,

        {
            provide: USER_REPOSITORY,
            useClass:
                process.env.DB_DRIVER == "pg" ? PgUserRepository : InMemoryUserRepository,
        },
    ],
    imports: [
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
