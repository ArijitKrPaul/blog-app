import { Controller, Get, HttpCode, HttpStatus, Post, Req, Request, UseGuards } from "@nestjs/common";
import { UserService } from "./user.service.js";
import { JwtGuard } from "../auth/guard/index.js";

@Controller('user')
export class UserController{
    constructor(
        private userService:UserService
    ){}

    @HttpCode(HttpStatus.OK)
    @Get('allBlogs')
    @UseGuards(JwtGuard)
    async getAllBlogs(@Request() req:any){
        return this.userService.getAllBlogs(req.user);
    }

    @HttpCode(HttpStatus.OK)
    @Get('myBlogs')
    @UseGuards(JwtGuard)
    async getMyBlogs(@Request() req:any){
        return this.userService.getUsersBlogs(req.user);
    }

    @HttpCode(HttpStatus.OK)
    @Post('logout')
    @UseGuards(JwtGuard)
    async logout(@Request() req:any){
        return this.userService.logoutUser(req.user);
    }
}