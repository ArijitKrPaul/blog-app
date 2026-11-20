import { Column, Entity, OneToMany, PrimaryGeneratedColumn,type Relation } from "typeorm";
import { Blog } from "../blog/blog.entity.js";

@Entity()
export class User{

    @PrimaryGeneratedColumn()
    id:number;

    @Column({unique:true})
    username:string;

    @Column({unique:true})
    email:string;

    @Column()
    password:string;

    @Column({nullable:true})
    refreshToken:string;

    @OneToMany(()=>Blog,(blog)=>blog.user)
    blog:Relation<Blog[]>;
}