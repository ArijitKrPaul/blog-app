import { ForbiddenException, Injectable, UnauthorizedException } from "@nestjs/common";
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
            throw new ForbiddenException("No user found! Please try a different Email")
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
            user:user.id,
            refreshToken:(await generateRefreshtoken).refreshToken,
            accesstoken:(await generateAccessToken).accesstoken,
        }
    }

    async signup(dto: SignUpDto) {
    const existingUser = await this.userRepository.findOne({
        where: [{ email: dto.email }, { username: dto.username }],
    });

    if (existingUser) {
        const field = existingUser.email === dto.email ? 'email' : 'username';
        throw new ForbiddenException(`This ${field} is already taken.`);
    }

    const newUser = new User();
    newUser.email = dto.email;
    newUser.password = await argon.hash(dto.password);
    newUser.username = dto.username;

    try {
        await this.userRepository.save(newUser);
    } catch (err: any) {
        if (err.code === 'ER_DUP_ENTRY') {
            throw new ForbiddenException('Email or username is already taken.');
        }
        throw err;
    }

    return {
        username: dto.username,
        email: dto.email,
        message: 'User registered successfully',
    };
    }

    async refreshAccessToken(token:string){
        const decodedToken=await this.jwtService.verify(token,{
            secret:this.config.get('REFRESH_TOKEN_SECRET')
        })

        const user=await this.userRepository.findOne({where:{id:decodedToken.user}})

        if(!user){
            throw new ForbiddenException("User not found.")
        }

        if(!(user.refreshToken===token)){
            throw new UnauthorizedException("Old refresh token.Please login again")
        }

        const newAccessToken=await this.signAccessToken(user.id)

        return {accessToken:newAccessToken.accesstoken}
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