import { Body, Controller, Get, HttpCode, Post, UseGuards, Request, } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthLoginDto } from './dto/auth-login.dto';
import { AuthRegisterDto } from './dto/auth-register.dto';
import { AuthRegisterResponseDto } from './dto/auth-register-response.dto';
import { AuthLoginResponseDto } from './dto/auth-login-response.dto';
import { Roles } from 'src/roles/role.decorator';
import { UserRole } from 'src/roles/role.enum';
import { AuthGuard } from './auth.guard';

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

    //FIXME: remove it
    @HttpCode(200)
    @Get("protected")
    @UseGuards(AuthGuard)
    async protected(@Request() req: Request) {
        return { ok: "allowed", user: req["user"] }
    }

    //FIXME: remove it
    @HttpCode(200)
    @Get('admin')
    @Roles(UserRole.Admin)
    async admin() {
        return { ok: "allowed" }
    }
}
