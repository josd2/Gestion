import {PrimaryGeneratedColumn , Column, Entity, CreateDateColumn, DeleteDateColumn, UpdateDateColumn } from "typeorm";

@Entity('user')
export class UserEntity {
    @PrimaryGeneratedColumn()
    id:number;

    @Column()
    nombre:string='';

    @Column({ unique: true })
    login: string;

    @Column()
    pass:string ='';

    @Column()
    role: string = '';

    @CreateDateColumn()
    createdAt?:Date

    @DeleteDateColumn()
    deletedAt?:Date

    @UpdateDateColumn()
    updatedAt?:Date

}
