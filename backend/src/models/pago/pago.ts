import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { TramiteEntity } from "../tramite/tramite";

@Entity('pago')
export class PagoEntity {
    @PrimaryGeneratedColumn()
    id: number=1;

    @ManyToOne(() => TramiteEntity)
    @JoinColumn({ name: 'tramiteId' })
    tramite: TramiteEntity;

    @Column()
    monto: number=0;
}