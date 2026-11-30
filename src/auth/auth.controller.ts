import { Body, Controller, HttpCode, HttpStatus, Post,Req,Res, UnauthorizedException } from "@nestjs/common";
import { AuthService } from "./auth.service.js";
import { LoginDto, SignUpDto } from "./dto/auth.dto.js";
import {type Request, type  Response } from "express";

@Controller('auth')
export class AuthController{
    constructor(
        private authService:AuthService
    ){}

    @HttpCode(HttpStatus.OK)
    @Post('login')
    async login(@Body() dto:LoginDto,@Res({passthrough:true}) res:Response){
        const {user,refreshToken,accesstoken}=await this.authService.login(dto)

        res.cookie("refreshToken",refreshToken,{
            httpOnly:true,
            secure:process.env.NODE_ENV=="production",
            sameSite:"lax" as const ,
            maxAge: 30 * 24 * 60 * 60 * 1000,
            path:"/auth/refresh"
        })

        return { accesstoken:accesstoken, user:user }
    }

    @HttpCode(HttpStatus.CREATED)
    @Post('signup')
    async signup(@Body() dto:SignUpDto){
        return this.authService.signup(dto);
    }


    @Post('/refresh')
    async refreshAccessToken(@Req() req:Request){

        const token=req.cookies?.refreshToken

        if(!token){
            throw new UnauthorizedException("Unauthorised User")
        }
        const accessToken=await this.authService.refreshAccessToken(token)

        return {
            accessToken:accessToken.accessToken
        }
    }
}