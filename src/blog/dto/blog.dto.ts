import { IsNotEmpty, IsNumber, IsOptional, IsString } from "class-validator";

export class BlogDto{

    @IsString()
    @IsNotEmpty()
    title:string;

    @IsString()
    @IsNotEmpty()
    description:string;

}

export class EditBlogDto{

    @IsNumber()
    @IsNotEmpty()
    blogid:number;

    @IsOptional()
    @IsString()
    title?:string;

    @IsOptional()
    @IsString()
    description?:string;

}