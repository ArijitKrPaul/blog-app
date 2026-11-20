import { Module } from "@nestjs/common";
import { BlogController } from "./blog.controller.js";
import { BlogService } from "./blog.service.js";
import { AuthModule } from "../auth/auth.module.js";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Blog } from "./blog.entity.js";
import { UserModule } from "../user/user.module.js";

@Module({
    imports:[TypeOrmModule.forFeature([Blog])],
    controllers:[BlogController],
    providers:[BlogService],
    exports:[TypeOrmModule]
})
export class BlogModule{}