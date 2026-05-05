import { Injectable, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { PagoEntity } from 'src/models/pago/pago';
import { TramiteEntity } from 'src/models/tramite/tramite';
import { Repository } from 'typeorm';

@Injectable()
export class PagoService {
  constructor(
    @InjectRepository(PagoEntity)
    private pagoRepo: Repository<PagoEntity>,

    @InjectRepository(TramiteEntity)
    private tramiteRepo: Repository<TramiteEntity>,
  ) {}

  async create(data: Partial<PagoEntity>) {
    const tramite = await this.tramiteRepo.findOne({
        where: { id: data.tramite?.id }
    });

    if (!tramite) throw new BadRequestException('Trámite no existe');

    if (!data.monto) {
        throw new BadRequestException('Monto requerido');
    }

    if (data.monto > tramite.monto) {
        throw new BadRequestException('Monto excede');
    }

    return this.pagoRepo.save(data);
  }

  findAll() {
    return this.pagoRepo.find();
  }
}