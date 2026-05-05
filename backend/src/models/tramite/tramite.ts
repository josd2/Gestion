import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { EmpresaEntity } from "../empresa/empresa";

export enum EstadoTramite {
  EN_PROCESO = 'EN_PROCESO',
  TERMINADO = 'TERMINADO',
  DECLARADO = 'DECLARADO',
  PARA_COBRO = 'PARA_COBRO',
  COBRADO = 'COBRADO',
  ARCHIVO = 'ARCHIVO',
  INACTIVO = 'INACTIVO',
}

@Entity('tramite')
export class TramiteEntity {
    @PrimaryGeneratedColumn()
    id: number=1;

    @ManyToOne(() => EmpresaEntity)
    @JoinColumn({ name: 'empresaId' })
    empresa: EmpresaEntity;

    @Column({ type: 'enum', enum: EstadoTramite })
    estado?: EstadoTramite;

    @Column()
    fecha?: Date;

    @Column()
    monto: number=0;
}