import { ForbiddenException, Injectable } from "@nestjs/common";
import { BlogDto, EditBlogDto } from "./dto/blog.dto.js";
import { InjectRepository } from "@nestjs/typeorm";
import { Blog } from "./blog.entity.js";
import { Repository } from "typeorm";
import { User } from "../user/user.entity.js";

@Injectable()
export class BlogService{

    constructor(
        @InjectRepository(Blog)
        private blogRepository:Repository<Blog>,
    ){}

    async addBlog(dto:BlogDto,user:any){

        const newBlog=new Blog;
        newBlog.title=dto.title;
        newBlog.description=dto.description;
        newBlog.user=user.userId;

        await this.blogRepository.save(newBlog)

        return {
            message:"Blog added successfully"
        }
    }

    async editBlog(dto:EditBlogDto,user:any){

        const existingBlog=await this.blogRepository.findOne({where:{blogId:dto.blogid},relations:{user:true}})

        if(!existingBlog){
            throw new ForbiddenException("Blog does not exist");
        }

            
        if(existingBlog.user.id!= user.userId){
            throw new ForbiddenException("Forbidden access");
        }

        if(dto.title!=""){
            existingBlog.title=dto.title as string;
        }
        if(dto.description!=""){
            existingBlog.description=dto.description as string;
        }

        await this.blogRepository.save(existingBlog);

        return {
            message:"Blog edited successfully"
        }
    }

    async deleteBlog(id:number,user:any){

        const existingBlog=await this.blogRepository.findOne({where:{blogId:id},relations:{user:true}})

        if(!existingBlog){
            throw new ForbiddenException("Blog does not exist");
        }
   
        if(existingBlog.user.id!= user.userId){
            throw new ForbiddenException("Forbidden access");
        }

        await this.blogRepository.delete({blogId:id})

        return {
            message:"blog deleted successfully"
        }
    }

}