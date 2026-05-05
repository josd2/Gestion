import { Module } from '@nestjs/common';
import { PagoService } from './pagos.service';
import { PagoController } from './pagos.controller';
import { PagoEntity } from 'src/models/pago/pago';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TramiteEntity } from 'src/models/tramite/tramite';

@Module({
  imports:[TypeOrmModule.forFeature([PagoEntity,TramiteEntity])],
  providers: [PagoService],
  controllers: [PagoController]
})
export class PagosModule {}
