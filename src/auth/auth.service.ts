import { ForbiddenException, Injectable } from "@nestjs/common";
import  {LoginDto, SignUpDto}  from "./dto/auth.dto.js";
import { JwtService } from "@nestjs/jwt";
import { User } from "../user/user.entity.js";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import * as argon from "argon2";
import { ConfigService } from "@nestjs/config";

@Injectable()
export class AuthService{

    constructor(private jwtService:JwtService,
        @InjectRepository(User)
        private userRepository:Repository<User>,
        private config:ConfigService
    ){}

    async login(dto:LoginDto){

        //check by email if user exists or not
        //if user exists check the password
        //if password is correct sign access and refresh token

        const user=await this.userRepository.findOne({where:{email:dto.email}});

        if(!user){
            throw new ForbiddenException("No user found")
        }

        const isPasswordCorrect=await argon.verify(user.password,dto.password);

        if(!isPasswordCorrect){
            throw new ForbiddenException("Password Incorrect");
        }
        
        const generateRefreshtoken=this.signRefreshToken(user.id);

        const generateAccessToken=this.signAccessToken(user.id);

        user.refreshToken=(await generateRefreshtoken).refreshToken;
        
        await this.userRepository.save(user);

        return {
            email:dto.email,
            password:dto.password,
            refreshToken:(await generateRefreshtoken).refreshToken,
            accesstoken:(await generateAccessToken).accesstoken,
            message:"user logged in successfully"
        }
    }

    async signup(dto:SignUpDto){

        //check if email already exists
        //if email exists give error
        //if not hash password and store in db

        const existingUser=await this.userRepository.findOne({where:{email:dto.email}});

        if(existingUser){
            throw new ForbiddenException("User already exists.Please use a different email.");
        }

        const newUser=new User;
        newUser.email=dto.email;
        newUser.password=await argon.hash(dto.password)
        newUser.username=dto.username;

        await this.userRepository.save(newUser);

        return {
            username:dto.username,
            email:dto.email,
            password:dto.password,
            success:200,
            message:'User registered successfully'
        }
    }

    async signRefreshToken(userid:number):Promise<{refreshToken:string}>{

        const payload={user:userid}

        const refreshToken=await this.jwtService.signAsync(payload,{
            expiresIn:this.config.get('REFRESH_TOKEN_EXPIRY'),
            secret:this.config.get('REFRESH_TOKEN_SECRET'),
        })

        return {refreshToken:refreshToken}
    }

    async signAccessToken(userid:number):Promise<{accesstoken:string}>{
        const payload={user:userid};

        const accessToken=await this.jwtService.signAsync(payload,{
            expiresIn:this.config.get('ACCESS_TOKEN_EXPIRY'),
            secret:this.config.get('ACCESS_TOKEN_SECRET')
        })

        return {accesstoken:accessToken};
    }
}