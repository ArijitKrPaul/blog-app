import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { User } from "./user.entity.js";
import { UserService } from "./user.service.js";
import { UserController } from "./user.controller.js";
import { BlogModule } from "../blog/blog.module.js";

@Module({
    imports:[BlogModule,TypeOrmModule.forFeature([User])],
    controllers:[UserController],
    providers:[UserService],
    exports:[TypeOrmModule]
})
export class UserModule{
}