import { Module } from '@nestjs/common';
import { AuthModule } from './auth/auth.module.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DataSource } from 'typeorm';
import { User } from './user/user.entity.js';
import { UserModule } from './user/user.module.js';
import { BlogModule } from './blog/blog.module.js';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { Blog } from './blog/blog.entity.js';


@Module({
  imports: [
    ConfigModule.forRoot({
    isGlobal:true,
    envFilePath:"./.env"
  }),
  AuthModule,
  UserModule,
  BlogModule,
  TypeOrmModule.forRoot({
    type:'mysql',
    host:'localhost',
    port:3306,
    username:'root',
    password:'password',
    database:'blog',
    entities:[User,Blog],
    synchronize:true,
  }),

],
  
  controllers: [],
  providers: [],
})
export class AppModule {
  constructor(private dataSource:DataSource){}
}
