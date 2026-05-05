import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity('empresa')
export class EmpresaEntity {
    @PrimaryGeneratedColumn()
    id:number=1;

    @Column()
    nombre:string='';
}