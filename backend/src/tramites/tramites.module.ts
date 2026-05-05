import { Module } from '@nestjs/common';
import { TramiteService } from './tramites.service';
import { TramiteController } from './tramites.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TramiteEntity } from 'src/models/tramite/tramite';
import { EmpresaEntity } from 'src/models/empresa/empresa';

@Module({
  imports:[TypeOrmModule.forFeature([TramiteEntity,EmpresaEntity])],
  providers: [TramiteService],
  controllers: [TramiteController]
})
export class TramitesModule {}
