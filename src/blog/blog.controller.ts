import { Body, Controller, Delete, HttpCode, HttpStatus, Param, ParseIntPipe, Patch, Post, Put, Query, Request, UseGuards } from "@nestjs/common";
import { BlogService } from "./blog.service.js";
import { JwtGuard } from "../auth/guard/jwt.guard.js";
import { BlogDto, EditBlogDto } from "./dto/blog.dto.js";


@Controller('blog')
export class BlogController{
    constructor(
        private blogService:BlogService
    ){}

    @HttpCode(HttpStatus.CREATED)
    @Post('addBlog')
    @UseGuards(JwtGuard)
    async addBlog(@Body() dto:BlogDto,@Request() req:any){
        return this.blogService.addBlog(dto,req.user)
    }

    @HttpCode(HttpStatus.OK)
    @Patch('editBlog')
    @UseGuards(JwtGuard)
    async editBlog(@Body() dto:EditBlogDto,@Request() req:any){
        return this.blogService.editBlog(dto,req.user)
    }

    @HttpCode(HttpStatus.OK)
    @Delete()
    @UseGuards(JwtGuard)
    async deleteBlog(@Query('id') id:number,@Request() req:any){
        return this.blogService.deleteBlog(id,req.user)
    }
}
