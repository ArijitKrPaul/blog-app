import { Body, Controller, HttpCode, HttpStatus, Post } from "@nestjs/common";
import { AuthService } from "./auth.service.js";
import { LoginDto, SignUpDto } from "./dto/auth.dto.js";

@Controller('auth')
export class AuthController{
    constructor(
        private authService:AuthService
    ){}

    @HttpCode(HttpStatus.OK)
    @Post('login')
    async login(@Body() dto:LoginDto){
        return this.authService.login(dto);
    }

    @HttpCode(HttpStatus.CREATED)
    @Post('signup')
    async signup(@Body() dto:SignUpDto){
        return this.authService.signup(dto);
    }
}