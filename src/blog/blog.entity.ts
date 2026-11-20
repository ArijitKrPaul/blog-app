import { Column, CreateDateColumn, Entity, ManyToOne, PrimaryGeneratedColumn,UpdateDateColumn,type Relation } from "typeorm";
import { User } from "../user/user.entity.js";

@Entity()
export class Blog{
    @PrimaryGeneratedColumn()
    blogId:number;

    @Column()
    title:string;

    @Column()
    description:string;

    @CreateDateColumn()
    date:Date;

    @UpdateDateColumn()
    updatedAt:Date;

    @ManyToOne(()=>User,(user)=>user.blog)
    user:Relation<User>;
}