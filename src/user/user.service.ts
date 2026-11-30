import { ForbiddenException, Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { User } from "./user.entity.js";
import { Repository } from "typeorm";
import { Blog } from "../blog/blog.entity.js";

@Injectable()
export class UserService{

    constructor(
        @InjectRepository(User)
        private userRepository:Repository<User>,
        @InjectRepository(Blog)
        private blogRepository:Repository<Blog>
    ){}

    async getAllBlogs(user:any){

        const existingUser=await this.userRepository.findOne({where:{id:user.userId},select:{
            id:true
        }});

        if(!existingUser){
            throw new ForbiddenException("Fobidden access.")
        }

        const allBlogs=await this.blogRepository.find({select:{
            blogId:true,
            title:true,
            description:true,
            date:true,
        }})

        return {
            blogs:allBlogs
        }
    }

    async getUsersBlogs(user:any){

        const existingUser=await this.userRepository.findOne({where:{id:user.userId},select:{
            id:true
        }});

        if(!existingUser){
            throw new ForbiddenException("Fobidden access.")
        }

        const userBlogs=await this.blogRepository.find({where:{
            user:{
                id:user.userId
            },
            
        },select:{
            blogId:true,
            title:true,
            description:true,
            date:true,
        }})
        
        if(userBlogs.length===0){
            return{
                message:"No blog till now."
            }
        }
        return {
            blogs:userBlogs
        }
    }

    async logoutUser(user:any){
        const existingUser=await this.userRepository.findOne({where:{id:user.userId}})

        if(!existingUser){
            throw new ForbiddenException("User does not exist")
        }

        existingUser.refreshToken='';

        await this.userRepository.save(existingUser);

        return {
            message:"User logged out successfully."
        }
    }

}