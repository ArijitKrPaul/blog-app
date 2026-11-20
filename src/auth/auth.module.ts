import { Module } from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { AuthController } from './auth.controller.js';
import { JwtModule } from '@nestjs/jwt';
import { UserModule } from '../user/user.module.js';
import { JwtStrategy } from './strategy/jwt.strategy.js';

@Module({
    imports:[UserModule,JwtModule],
    providers:[AuthService,JwtStrategy],
    controllers:[AuthController],
  
})
export class AuthModule{}