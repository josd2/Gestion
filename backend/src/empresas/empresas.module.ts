import { Module } from '@nestjs/common';
import { EmpresaService } from './empresas.service';
import { EmpresaController } from './empresas.controller';
import { EmpresaEntity } from 'src/models/empresa/empresa';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [
    TypeOrmModule.forFeature([EmpresaEntity]),
  ],
  providers: [EmpresaService],
  controllers: [EmpresaController]
})
export class EmpresasModule {}
