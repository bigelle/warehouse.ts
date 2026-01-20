import { Inject, Injectable } from '@nestjs/common';
import { AuthLoginDto } from './dto/auth-login.dto';
import { AuthLoginResponseDto } from './dto/auth-login-response.dto';
import { UserRepository } from 'src/database/user.repository.abstract';
import { AuthRegisterDto } from './dto/auth-register.dto';
import { AuthRegisterResponseDto } from './dto/auth-register-response.dto';
import { checkPassword, hashPassword } from 'src/cryptos';
import { USER_REPOSITORY } from 'src/database/user.repository.token';
import { User } from './entities/user';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
    constructor(
        @Inject(USER_REPOSITORY) 
        private readonly users: UserRepository,
        private jwtService: JwtService,
    ){}

    async create_account(authRegisterDto: AuthRegisterDto): Promise<AuthRegisterResponseDto> {

        const hashed = await hashPassword(authRegisterDto.password)

        let uuid: string;
        let created_at: Date;
        try {
            [uuid, created_at] = await this.users.createUser(authRegisterDto.username, hashed, authRegisterDto.role)
        } catch (e) {
            throw new Error("can not create user", { cause: e })
        }

        return new AuthRegisterResponseDto(uuid, created_at)
    }

    async login(authLoginDto: AuthLoginDto): Promise<AuthLoginResponseDto> {
        let user: User;

        try {
            user = await this.users.getUserByName(authLoginDto.username)
        } catch (e) {
            console.error("getting user from db:", e)
            throw new Error("invalid username or password")
        }

        if (!checkPassword(authLoginDto.password, user.hashed_password)) {
            throw new Error("invalid username or password")
        }

        const payload = { sub: user.uuid, username: user.username, role: user.role };

        return new AuthLoginResponseDto(user.uuid, await this.jwtService.signAsync(payload))
    }
}
