import { Body, Controller, HttpCode, Post, } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthLoginDto } from './dto/auth-login.dto';
import { AuthRegisterDto } from './dto/auth-register.dto';
import { AuthRegisterResponseDto } from './dto/auth-register-response.dto';
import { AuthLoginResponseDto } from './dto/auth-login-response.dto';

@Controller('auth')
export class AuthController {
    constructor(private authService: AuthService) { }

    @Post("create")
    async create(@Body() authRegisterDto: AuthRegisterDto): Promise<AuthRegisterResponseDto> {
        return this.authService.create_account(authRegisterDto)
    }

    @HttpCode(200)
    @Post('login')
    async login(@Body() authLoginDto: AuthLoginDto): Promise<AuthLoginResponseDto> {
        return this.authService.login(authLoginDto);
    }
}
