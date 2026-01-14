import { Body, Controller, HttpCode, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthLoginDto } from './dto/auth-login.dto';
import { AuthRegisterDto } from './dto/auth-register.dto';
import { AuthRegisterResponse } from './dto/auth-register-response.dto';

@Controller('auth')
export class AuthController {
    constructor(private authService: AuthService) {}

    @Post("create")
    async create(@Body() authRegisterDto: AuthRegisterDto): Promise<AuthRegisterResponse> {
        return this.authService.create_account(authRegisterDto)
    }

    @HttpCode(200)
    @Post('login')
    async login(@Body() authLoginDto: AuthLoginDto) {
        return this.authService.login(authLoginDto);
    }
}
